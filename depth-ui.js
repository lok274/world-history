import { readings } from "./depth-data.js?v=deep-1";
import { makeSourceList } from "./evidence-ui.js?v=deep-1";

export function readingPanel(id) {
  const item = readings.get(id);
  const panel = document.createElement("details");
  panel.id = "read-" + id;
  panel.className = "deep-reading";
  const summary = document.createElement("summary");
  const label = document.createElement("span");
  label.className = "deep-label";
  label.textContent = "深入閱讀";
  const question = document.createElement("strong");
  question.textContent = item.question;
  summary.append(label, question);
  const body = document.createElement("div");
  body.className = "deep-text";
  for (const text of item.paragraphs) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    body.append(paragraph);
  }

  const disclosure = document.createElement("details");
  disclosure.className = "evidence-disclosure";
  const sourceHeading = document.createElement("summary");
  sourceHeading.textContent = "深入篇依據（" + item.sources.length + " 項）";
  disclosure.append(sourceHeading, makeSourceList(item.sources.map(s => s.id), item.sources));
  const permalink = document.createElement("a");
  permalink.href = "#" + panel.id;
  permalink.textContent = "本篇連結";
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "收起深入篇 ↑";
  close.addEventListener("click", () => {
    panel.open = false;
    summary.focus({ preventScroll: true });
    panel.scrollIntoView({ block: "nearest" });
  });
  const actions = document.createElement("div");
  actions.className = "deep-actions";
  actions.append(permalink, close);
  body.append(disclosure, actions);
  panel.append(summary, body);
  return panel;
}

// A reading is nested inside a timeline, person or region disclosure.
export function openReading() {
  if (!location.hash.startsWith("#read-")) return;
  const panel = document.getElementById(location.hash.slice(1));
  if (!panel?.classList.contains("deep-reading")) return;
  const article = panel.parentElement.closest("details");
  article.open = true;
  panel.open = true;
  panel.querySelector("summary").focus({ preventScroll: true });
  panel.scrollIntoView({ block: "start" });
}
