import { linksFor, nodes, otherId, sourcesFor } from "./connections-model.js?v=links-1";
import { makeSourceList } from "./evidence-ui.js?v=links-1";

export function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

export function relationLabel(edge, root) {
  if (edge.kind === "influence") return edge.from === root ? "受起點影響" : "影響起點";
  return { exchange: "雙向交流", context: "歷史背景", comparison: "比較" }[edge.kind];
}

function articleLink(id) {
  const node = nodes.get(id);
  const link = element("a", "", node.title);
  link.href = node.href;
  return link;
}

export function explanation(edge, heading = "h2") {
  const block = element("div", "connection-reading");
  const pair = element("p", "connection-pair");
  const verb = { influence: "影響了", exchange: "雙向交流", context: "背景關聯", comparison: "比較" };
  pair.append(articleLink(edge.from), element("strong", "", verb[edge.kind]), articleLink(edge.to));
  const title = element(heading, "connection-title", edge.title);
  block.append(pair, title, element("p", "", edge.explanation));
  if (edge.caveat) {
    const note = element("p", "connection-note");
    note.append(element("strong", "", "讀史提示"), edge.caveat);
    block.append(note);
  }
  const sources = sourcesFor(edge);
  const evidence = element("details", "evidence-disclosure");
  evidence.append(element("summary", "", "查看關係依據（" + sources.length + " 項）"),
    makeSourceList(sources.map(source => source.id), sources));
  block.append(evidence);
  return block;
}

export function appendConnections(container, id, heading) {
  const links = linksFor(id);
  if (!links.length) return;
  const panel = element("details", "inline-connections");
  panel.append(element("summary", "", "歷史關係（" + links.length + "）"));
  container.append(panel);
  panel.addEventListener("toggle", () => {
    if (!panel.open || panel.childElementCount > 1) return;
    const content = element("div", "connection-content");
    const explore = element("a", "connection-open", "在關係圖繼續探索 →");
    function show(edge) {
      content.replaceChildren(explanation(edge, heading));
      explore.href = "./connections.html#" + id + "/" + otherId(edge, id);
    }
    if (links.length > 1) {
      const picker = element("select", "connection-picker");
      picker.setAttribute("aria-label", "選擇與「" + nodes.get(id).title + "」相關的解說");
      for (const edge of links) picker.add(new Option(edge.title));
      picker.addEventListener("change", () => show(links[picker.selectedIndex]));
      panel.append(picker);
    }
    content.setAttribute("aria-live", "polite");
    panel.append(content, explore);
    show(links[0]);
  });
}
