import { appendParagraphs, readingLinks } from "./reading.js?v=review-1";
import { events } from "./events.js?v=links-1";
import { regionalHistories } from "./regional-history-data.js?v=deep-1";
import { makeEvidenceDisclosure, makeSourceList } from "./evidence-ui.js?v=deep-1";
import { renderQuestion } from "./question-ui.js?v=deep-1";
import { figures } from "./figures.js?v=review-1";
import { appendConnections } from "./connection-ui.js?v=deep-1";
import { readingPanel } from "./depth-ui.js?v=deep-1";

const regions = [
  ["east-asia", "東亞"],
  ["southeast-asia", "東南亞"],
  ["south-asia", "南亞"],
  ["west-asia", "西亞"],
  ["africa", "非洲"],
  ["europe", "歐洲"],
  ["americas", "美洲"],
  ["oceania", "大洋洲"],
];
const eventNames = new Map(events.map(event => [event.id, event.title]));
const milestoneLinks = new Map(regionalHistories.flatMap(region =>
  region.tracks.flatMap(track => track.milestones.filter(milestone => milestone.id).map(milestone => [
    milestone.id,
    { title: milestone.title, href: `./region.html?region=${region.id}#${milestone.id}` },
  ])),
));

function makeRelatedLink(href, name, relation) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = href;
  link.textContent = name;
  item.append(link, " · " + (relation === "direct" ? "直接相關" : "背景關聯"));
  return item;
}

function renderFigure(figure) {
  const details = document.createElement("details");
  details.className = "person-card";
  details.id = "person-" + figure.id;
  const summary = document.createElement("summary");
  const heading = document.createElement("span");
  heading.className = "person-heading";
  const years = document.createElement("span");
  years.className = "person-years";
  years.textContent = figure.years;
  const name = document.createElement("span");
  name.className = "person-name";
  name.textContent = figure.name;
  const teaser = document.createElement("span");
  teaser.className = "person-summary";
  teaser.textContent = figure.summary;
  heading.append(years, name, teaser);
  const toggle = document.createElement("span");
  toggle.className = "person-toggle";
  toggle.setAttribute("aria-hidden", "true");
  summary.append(heading, toggle);

  const body = document.createElement("div");
  body.className = "person-content";
  for (const section of figure.sections) {
    const part = document.createElement("section");
    part.className = "person-story-part";
    const title = document.createElement("h4");
    title.textContent = section.heading;
    part.append(title);
    appendParagraphs(part, section.text);
    const evidence = makeEvidenceDisclosure(section.evidence, figure.sources, "查看這段依據");
    if (evidence) part.append(evidence);
    body.append(part);
  }
  body.append(readingPanel(details.id));
  appendConnections(body, details.id, "h4");
  body.append(renderQuestion("person-" + figure.id, figure.question, figure.sources, "h4"));

  const related = document.createElement("section");
  related.className = "person-related";
  const relatedTitle = document.createElement("h4");
  relatedTitle.textContent = "關聯閱讀";
  const relatedList = document.createElement("ul");
  for (const link of figure.relatedEvents) {
    relatedList.append(makeRelatedLink("#" + link.id, eventNames.get(link.id), link.relation));
  }
  for (const link of figure.relatedMilestones) {
    const target = milestoneLinks.get(link.id);
    relatedList.append(makeRelatedLink(target.href, target.title, link.relation));
  }
  if (relatedList.hasChildNodes()) {
    related.append(relatedTitle, relatedList);
    body.append(related);
  }

  const sources = document.createElement("section");
  sources.className = "person-sources";
  const sourcesTitle = document.createElement("h4");
  sourcesTitle.textContent = "資料來源";
  sources.append(sourcesTitle, makeSourceList(figure.sources.map(source => source.id), figure.sources));
  body.append(sources, readingLinks("#people"));
  details.append(summary, body);
  return details;
}

const root = document.querySelector("#people-content");
if (root) {
  const nav = document.createElement("nav");
  nav.className = "people-index";
  nav.setAttribute("aria-label", "按地區選擇歷史人物");
  for (const [id, title] of regions) {
    const group = figures.filter(figure => figure.region === id);
    if (!group.length) continue;
    const link = document.createElement("a");
    link.href = "#people-" + id;
    link.textContent = title + "（" + group.length + "）";
    nav.append(link);
    const section = document.createElement("section");
    section.className = "people-region";
    section.id = "people-" + id;
    const heading = document.createElement("h3");
    heading.textContent = title;
    const list = document.createElement("div");
    list.className = "people-list";
    for (const figure of group) list.append(renderFigure(figure));
    section.append(heading, list);
    root.append(section);
  }
  root.before(nav);

  function openPersonFromHash() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.classList.contains("person-card")) return;
    target.open = true;
    target.querySelector("summary").focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", openPersonFromHash);
  openPersonFromHash();
}
