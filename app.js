import { events } from "./events.js";
import { makeEventMap } from "./event-map.js?v=route-stop-nav";

const byId = new Map(events.map(event => [event.id, event]));
const list = document.querySelector("#events");
const template = document.querySelector("#event-template");
const filters = document.querySelector("#filters");
const form = filters.querySelector("form");
const keyword = document.querySelector("#keyword");
const period = document.querySelector("#period");
const region = document.querySelector("#region");
const reset = form.querySelector("[type=reset]");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty");
const rows = new Map();

function appendLink(list, label, url) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.textContent = label;
  link.href = url;
  item.append(link);
  list.append(item);
}

function renderEvent(event) {
  const row = template.content.firstElementChild.cloneNode(true);
  row.id = event.id;
  for (const field of ["date", "theme", "title", "summary", "what", "why"]) {
    row.querySelector(`.event-${field}`).textContent = event[field];
  }
  row.querySelector(".event-theme").dataset.theme = event.theme;
  row.querySelector(".event-regions").textContent = event.regions.join("・");
  for (const id of event.related) {
    appendLink(row.querySelector(".related-list"), byId.get(id).title, `#${id}`);
  }
  for (const source of event.sources) {
    appendLink(row.querySelector(".source-list"), source.label, source.url);
  }
  const details = row.querySelector("details");
  const mapSlot = row.querySelector(".event-map-slot");
  details.addEventListener("toggle", () => {
    if (!details.open || mapSlot.hasChildNodes()) return;
    const map = makeEventMap(event.id, details);
    if (map) mapSlot.append(map);
  });
  const status = row.querySelector(".copy-status");
  details.querySelector("summary").addEventListener("click", () => {
    const hash = `#${event.id}`;
    if (!details.open) {
      history.replaceState(null, "", hash);
    } else if (location.hash === hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    status.textContent = "";
  });
  row.querySelector(".copy-link").addEventListener("click", async () => {
    const url = new URL(`#${event.id}`, location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = "已複製事件連結";
    } catch {
      status.textContent = `請選取並複製連結：${url}`;
    }
  });
  return row;
}

function normalize(text) {
  return text.normalize("NFKC").toLocaleLowerCase("zh-HK");
}

const searchable = new Map(events.map(event => [
  event.id,
  normalize([event.title, event.summary, event.what, event.why, event.theme, event.date, ...event.regions].join(" ")),
]));

function updateResults() {
  const terms = normalize(keyword.value).trim().split(/\s+/).filter(Boolean);
  const [from, to] = period.value ? period.value.split("-").map(Number) : [1400, 1900];
  let visible = 0;
  for (const event of events) {
    const matches = event.start <= to && event.end >= from
      && (!region.value || event.regions.includes(region.value))
      && terms.every(term => searchable.get(event.id).includes(term));
    rows.get(event.id).hidden = !matches;
    if (matches) visible += 1;
  }
  count.textContent = `顯示 ${visible} 則事件，共 ${events.length} 則`;
  empty.hidden = visible !== 0;
  reset.disabled = !terms.length && !period.value && !region.value;
}

function openEventFromHash() {
  const row = rows.get(location.hash.slice(1));
  if (!row) return;
  if (row.hidden) {
    form.reset();
    updateResults();
  }
  row.querySelector("details").open = true;
  row.querySelector("summary").focus({ preventScroll: true });
  row.scrollIntoView({ block: "start", behavior: "instant" });
}

for (const event of [...events].sort((left, right) => left.start - right.start)) {
  const row = renderEvent(event);
  rows.set(event.id, row);
  list.append(row);
}
filters.hidden = false;
document.querySelector("#results-bar").hidden = false;
form.addEventListener("input", updateResults);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", () => {
  const returnFocus = document.activeElement === reset;
  // The reset event precedes the form control value changes.
  setTimeout(() => {
    updateResults();
    if (returnFocus && reset.disabled) keyword.focus();
  }, 0);
});
document.querySelector("#empty-reset").addEventListener("click", () => {
  form.reset();
  keyword.focus();
});
window.addEventListener("hashchange", openEventFromHash);
updateResults();
openEventFromHash();
