import "./reading.js?v=review-1";
import { connections, guides, nodes, linksFor, otherId, readSelection } from "./connections-model.js?v=deep-1";
import { element, explanation, relationLabel } from "./connection-ui.js?v=deep-1";
import { readings } from "./depth-data.js?v=deep-1";

const get = id => document.getElementById(id);
const atlas = get("atlas");
const picker = get("start");
const subject = get("subject");
const targets = get("targets");
const diagram = get("diagram");
const lines = get("lines");
const article = get("interpretation");
const narrow = matchMedia("(max-width: 36rem)");
const column = matchMedia("(max-width: 60rem)");

function link(href, name, className) {
  const item = element("a", className, name);
  item.href = href;
  return item;
}

const groups = new Map();
for (const node of nodes.values()) {
  if (!linksFor(node.id).length) continue;
  if (!groups.has(node.group)) {
    const group = element("optgroup");
    group.label = node.group;
    groups.set(node.group, group);
    picker.append(group);
  }
  groups.get(node.group).append(new Option(node.title, node.id));
}
picker.addEventListener("change", () => { location.hash = picker.value; });
get("scope").textContent = "精選 " + picker.length + " 篇事件、人物和地區史事，共 " + connections.length
  + " 條關係。導讀按主題編排，次序不一定按年代先後。";

function guideHash(guide, step) {
  return "#guide/" + guide.id + "/" + step;
}
for (const guide of guides) {
  get("guides").append(link(guideHash(guide, 1), guide.title));
}

function showGuide(guide, step) {
  const progress = get("guide-progress");
  progress.replaceChildren();
  for (const [i, tab] of get("guides").querySelectorAll("a").entries()) {
    if (guides[i] === guide) tab.setAttribute("aria-current", "true");
    else tab.removeAttribute("aria-current");
  }
  if (!guide) {
    progress.append(element("span", "", "自由探索"), link("#guide/silver/1", "開始導讀"));
    return;
  }
  const last = guide.steps.length - 1;
  const label = element("span", "", guide.title + "　" + step + " / " + last);
  label.setAttribute("aria-live", "polite");
  if (step > 1) progress.append(link(guideHash(guide, step - 1), "上一段"));
  progress.append(label);
  if (step < last) progress.append(link(guideHash(guide, step + 1), "下一段 →", "advance"));
  else progress.append(link(guideHash(guide, 1), "重讀"));
}

// Each path attaches to a separate point on the starting card. Keep text in
// normal flow so changes in font, line wrapping and zoom also move the lines.
function drawLines() {
  const frame = diagram.getBoundingClientRect();
  if (!frame.width) return;
  const box = subject.getBoundingClientRect();
  const cards = [...targets.children];
  const stacked = targets.getBoundingClientRect().top >= box.bottom;
  const count = cards.length;
  lines.replaceChildren();
  for (const [i, card] of cards.entries()) {
    const end = card.getBoundingClientRect();
    const x = end.left - frame.left;
    const y = end.top - frame.top + end.height / 2;
    let d;
    if (stacked) {
      const lane = 8 + (count - 1 - i) * 11;
      d = "M" + lane + " " + box.height + " V" + (y - 6) + " q0 6 6 6 H" + x;
    } else {
      const offset = i - (count - 1) / 2;
      const startY = box.top - frame.top + box.height / 2 + offset * Math.min(17, box.height / (count + 1));
      const lane = box.width + (x - box.width) * (0.67 - Math.abs(offset) * 0.18);
      const dy = y - startY;
      const r = Math.min(7, Math.abs(dy) / 2);
      const ry = Math.sign(dy) * r;
      d = "M" + box.width + " " + startY + " H" + (lane - r)
        + " q" + r + " 0 " + r + " " + ry + " V" + (y - ry)
        + " q0 " + ry + " " + r + " " + ry + " H" + x;
    }
    const path = document.createElementNS(lines.namespaceURI, "path");
    path.setAttribute("d", d);
    const dir = card.dataset.direction;
    if (dir === "both" || dir === "out") path.setAttribute("marker-end", "url(#head)");
    if (dir === "both" || dir === "in") path.setAttribute("marker-start", "url(#head)");
    if (dir === "none") path.setAttribute("stroke-dasharray", "5 5");
    if (card.hasAttribute("aria-current")) path.setAttribute("class", "chosen-line");
    lines.append(path);
  }
}

function showBranches(root, target, links) {
  const limit = narrow.matches ? 3 : 5;
  const node = nodes.get(root);
  subject.replaceChildren(element("span", "", "起點 · " + node.group), element("strong", "", node.title),
    element("span", "", node.date), link(node.href, "閱讀原文"));
  get("branches").textContent = "選一條分支看解說（" + links.length + "）";
  const selected = links.findIndex(edge => otherId(edge, root) === target);
  const start = Math.floor(selected / limit) * limit;
  const pages = get("pages");
  pages.replaceChildren();
  function branchHref(edge) {
    return "#" + root + "/" + otherId(edge, root);
  }
  if (links.length > limit) pages.append(element("span", "", (start + 1) + "–" + Math.min(links.length, start + limit) + " / " + links.length));
  if (start > 0) pages.append(link(branchHref(links[start - limit]), "上一組"));
  if (start + limit < links.length) pages.append(link(branchHref(links[start + limit]), "下一組"));
  targets.replaceChildren();
  for (const edge of links.slice(start, start + limit)) {
    const other = nodes.get(otherId(edge, root));
    const card = link(branchHref(edge), "", "branch");
    card.dataset.direction = edge.kind === "exchange" ? "both"
      : edge.kind === "influence" ? (edge.from === root ? "out" : "in") : "none";
    card.append(element("span", "branch-kind", relationLabel(edge, root)),
      element("strong", "", other.title), element("span", "branch-date", other.date));
    if (other.id === target) card.setAttribute("aria-current", "true");
    targets.append(card);
  }
  return links[selected];
}

function jumpToReading() {
  article.focus({ preventScroll: true });
  if (column.matches) article.scrollIntoView({ block: "start" });
  else if (article.getBoundingClientRect().top < 0) atlas.scrollIntoView({ block: "start" });
}

function render(move = false, read = false) {
  const { root, target, guide, step } = readSelection(location.hash);
  picker.value = root;
  showGuide(guide, step);
  const edge = showBranches(root, target, linksFor(root));
  const forward = linksFor(target).find(item => item !== edge) ?? edge;
  const explore = link("#" + target + "/" + otherId(forward, target),
    "以「" + nodes.get(target).title + "」為起點", "continue-from");
  const back = element("button", "return-graph", "↑ 返回分支");
  back.addEventListener("click", () => {
    targets.querySelector("[aria-current]").focus({ preventScroll: true });
    diagram.scrollIntoView({ block: "start" });
  });
  const heading = element("p", "reading-label", "關係解說");
  if (guide) {
    const next = step < guide.steps.length - 1;
    heading.append(link(guideHash(guide, next ? step + 1 : 1),
      next ? "導讀下一段 →" : "重讀導讀"));
  }
  const more = element("nav", "deep-related");
  more.setAttribute("aria-label", "兩篇深入閱讀");
  more.append(element("h3", "", "深入閱讀"));
  for (const id of [root, target]) {
    const item = readings.get(id);
    more.append(link(item.href, item.question));
  }
  article.replaceChildren(heading, explanation(edge), explore, back, more);
  document.title = edge.title + "｜歷史關係圖";
  atlas.hidden = false;
  drawLines();
  if (!move) return;
  if (read) return jumpToReading();
  if (document.activeElement !== picker) atlas.focus({ preventScroll: true });
  if (atlas.getBoundingClientRect().top < 0 || column.matches) atlas.scrollIntoView({ block: "start" });
}

// Let the URL retain the selected topic when skipping navigation by keyboard.
document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  atlas.focus({ preventScroll: true });
  atlas.scrollIntoView();
});
let jumpOnChange = false;
document.addEventListener("click", event => {
  const choice = event.target.closest(".branch, a[href^='#guide/']");
  if (!choice || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (choice.hash === location.hash || choice.matches(".branch[aria-current]")) {
    event.preventDefault();
    jumpToReading();
  } else {
    jumpOnChange = true;
  }
});
window.addEventListener("hashchange", () => {
  render(true, jumpOnChange);
  jumpOnChange = false;
});
narrow.addEventListener("change", () => {
  const { root, target } = readSelection(location.hash);
  showBranches(root, target, linksFor(root));
  drawLines();
});
render();
const observer = new ResizeObserver(drawLines);
for (const item of [diagram, subject, targets]) observer.observe(item);
