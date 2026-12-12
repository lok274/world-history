import { appendParagraphs, readingLinks } from "./reading.js?v=review-1";
import { events } from "./events.js?v=links-1";
import { makeEventMap } from "./event-map.js?v=deep-1";
import { makeEvidenceDisclosure, makeSourceList } from "./evidence-ui.js?v=deep-1";
import { renderQuestion } from "./question-ui.js?v=deep-1";
import { figuresByEvent } from "./figures.js?v=review-1";
import "./regional-history.js?v=deep-1";
import "./people-ui.js?v=deep-1";
import { appendConnections } from "./connection-ui.js?v=deep-1";
import { readingPanel, openReading } from "./depth-ui.js?v=deep-1";
import { readings } from "./depth-data.js?v=deep-1";
import "./depth-index.js?v=deep-1";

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
  for (const field of ["date", "theme", "title", "summary"]) {
    row.querySelector(`.event-${field}`).textContent = event[field];
  }
  row.querySelector(".event-theme").dataset.theme = event.theme;
  row.querySelector(".event-regions").textContent = event.regions.join("・");
  for (const id of event.related) {
    appendLink(row.querySelector(".related-list"), byId.get(id).title, `#${id}`);
  }
  row.querySelector(".source-list").replaceWith(makeSourceList(event.sources.map(s => s.id), event.sources));
  const details = row.querySelector("details");
  const mapSlot = row.querySelector(".event-map-slot");
  row.querySelector(".event-question").textContent = event.leadQuestion;
  row.querySelector(".map-jump").addEventListener("click", () => {
    mapSlot.focus({ preventScroll: true });
    mapSlot.scrollIntoView({ block: "start" });
  });
  const overview = makeEvidenceDisclosure(
    [...(event.evidence?.date ?? []), ...(event.evidence?.summary ?? [])], event.sources, "查看事件概要依據",
  );
  if (overview) {
    overview.classList.add("evidence-overview");
    row.querySelector(".event-intro").after(overview);
  }
  for (const field of ["background", "what", "why"]) {
    const section = row.querySelector(`.event-${field}`);
    appendParagraphs(section, event[field]);
    const evidence = makeEvidenceDisclosure(event.evidence?.[field], event.sources, "查看這段依據");
    if (evidence) section.append(evidence);
  }
  row.querySelector(".explanation").append(readingPanel(event.id));
  appendConnections(row.querySelector(".explanation"), event.id, "h3");
  const question = renderQuestion(event.id, event.question, event.sources);
  if (question) row.querySelector(".event-links").before(question);
  const people = figuresByEvent.get(event.id);
  if (people?.length) {
    const section = document.createElement("section");
    const heading = document.createElement("h3");
    heading.textContent = "相關人物";
    const list = document.createElement("ul");
    for (const { figure, relation } of people) {
      appendLink(list, figure.name + (relation === "context" ? "（背景關聯）" : ""), "#person-" + figure.id);
    }
    section.append(heading, list);
    row.querySelector(".event-links").append(section);
  }
  details.addEventListener("toggle", () => {
    if (!details.open || mapSlot.hasChildNodes()) return;
    const map = makeEventMap(event.id, details);
    if (map) mapSlot.append(map);
  });
  const status = row.querySelector(".copy-status");
  status.after(readingLinks("#timeline"));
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
  normalize([event.title, event.summary, event.leadQuestion, event.background, event.what, event.why,
    event.theme, event.date, ...event.regions, readings.get(event.id).question,
    ...readings.get(event.id).paragraphs].join(" ")),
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
  const id = location.hash.slice(1);
  if (id.startsWith("read-")) {
    if (rows.get(id.slice(5))?.hidden) {
      form.reset();
      updateResults();
    }
    openReading();
    return;
  }
  const row = rows.get(id);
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
// A repeated directory selection won't dispatch hashchange after a reader
// manually closes the target or changes the timeline filters.
document.querySelector("#reading-index").addEventListener("click", event => {
  const link = event.target.closest("a");
  if (link?.href !== location.href || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openEventFromHash();
});
updateResults();
openEventFromHash();
