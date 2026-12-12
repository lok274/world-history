import "./reading.js?v=review-1";
import { sourceReviews } from "./source-reviews.js?v=deep-1";
import { events } from "./events.js?v=links-1";
import { figures } from "./figures.js?v=review-1";
import { regionalHistories } from "./regional-history-data.js?v=deep-1";
import { earlyMaps } from "./map-data-early.js?v=review-1";
import { lateMaps } from "./map-data-late.js?v=review-1";
import { landSource, paintingSource } from "./site-sources.js?v=review-1";
import { connections, sourcesFor, relationHref } from "./connections-model.js?v=deep-1";
import { readings } from "./depth-data.js?v=deep-1";

const statuses = { checked: "已核對", partial: "部分核對", replaced: "已替換" };
const entries = new Map(sourceReviews.map(review => [review.url, { ...review, usage: new Map() }]));
function register(sources, name, href) {
  for (const { url, label } of sources) {
    const entry = entries.get(url);
    entry.label ??= label;
    entry.usage.set(href, name);
  }
}
const maps = { ...earlyMaps, ...lateMaps };
for (const event of events) {
  register(event.sources, event.title, "./index.html#" + event.id);
  register(maps[event.id].sources, event.title + "地圖", "./index.html#" + event.id);
}
for (const figure of figures) register(figure.sources, figure.name, "./index.html#person-" + figure.id);
for (const region of regionalHistories) {
  const byId = new Map(region.sources.map(source => [source.id, source]));
  for (const track of region.tracks) {
    for (const item of track.milestones) {
      register(item.sources.map(id => byId.get(id)), region.title + " · " + item.title,
        "./region.html?region=" + region.id + "#" + item.id);
    }
  }
}
for (const reading of readings.values()) {
  register(reading.sources, "深入閱讀 · " + reading.question, reading.href);
}
for (const edge of connections) {
  register(sourcesFor(edge), "歷史關係 · " + edge.title, relationHref(edge));
}
register([paintingSource], "首頁畫作", "./index.html#top");
register([landSource], "時間線地圖", "./index.html#timeline");

const all = [...entries.values()];
const count = status => all.filter(item => item.status === status).length;
document.querySelector("#review-counts").textContent =
  `按不同網址計算，現用 ${count("checked") + count("partial")} 個來源。其中 ${count("checked")} 個已核對，${count("partial")} 個只核對到部分資料。另有 ${count("replaced")} 個舊網址已替換。`;
const filters = document.querySelector("#review-filters");
const keyword = document.querySelector("#review-keyword");
const filter = document.querySelector("#review-filter");
const results = document.querySelector("#review-results");
const list = document.querySelector("#review-list");
const previous = document.querySelector("#prev-page");
const next = document.querySelector("#next-page");
const pageSize = 10;
let matches = [];

function renderEntry({ status, label, url, note, usage }) {
  const item = document.createElement("li");
  const tag = document.createElement("span");
  tag.className = "review-status";
  tag.dataset.status = status;
  tag.textContent = statuses[status];
  const title = document.createElement("h2");
  if (status === "replaced") {
    title.textContent = url;
  } else {
    const source = document.createElement("a");
    source.href = url;
    source.textContent = label;
    title.append(source);
  }
  const description = document.createElement("p");
  description.textContent = note;
  item.append(tag, title, description);
  if (usage.size) {
    const links = document.createElement("div");
    links.className = "review-usage";
    for (const [href, name] of usage) {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = name;
      links.append(link);
    }
    item.append(links);
  }
  return item;
}

function show(start, move = false) {
  const page = matches.slice(start, start + pageSize);
  results.textContent = page.length
    ? `共 ${matches.length} 個來源，顯示第 ${start + 1} 至 ${start + page.length} 個`
    : "沒有符合條件的來源。試試其他字眼或核對情況。";
  list.start = start + 1;
  list.replaceChildren(...page.map(renderEntry));
  previous.disabled = start === 0;
  next.disabled = start + pageSize >= matches.length;
  previous.parentElement.hidden = matches.length <= pageSize;
  if (move) {
    results.tabIndex = -1;
    results.focus({ preventScroll: true });
    results.scrollIntoView({ block: "start" });
  }
}

function update() {
  const terms = keyword.value.trim().toLowerCase().split(/\s+/);
  matches = all.filter(entry => {
    if (filter.value === "current" ? entry.status === "replaced" : entry.status !== filter.value) return false;
    const text = [entry.label, entry.url, entry.note, ...entry.usage.values()].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
  show(0);
}
previous.addEventListener("click", () => show(list.start - 1 - pageSize, true));
next.addEventListener("click", () => show(list.start - 1 + pageSize, true));
filters.addEventListener("input", update);
filters.hidden = false;
update();
