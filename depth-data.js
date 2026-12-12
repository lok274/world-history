import { eventDepth } from "./depth-events.js?v=deep-1";
import { personDepth } from "./depth-people.js?v=deep-1";
import { asiaDepth } from "./depth-asia.js?v=deep-1";
import { americasDepth } from "./depth-americas.js?v=deep-1";
import { europeDepth } from "./depth-europe.js?v=deep-1";
import { nodes } from "./connections-model.js?v=deep-1";

const content = { ...eventDepth, ...personDepth, ...asiaDepth, ...americasDepth, ...europeDepth };

export const readings = new Map();
for (const [id, node] of nodes) {
  const { question, paragraphs, sources } = content[id];
  readings.set(id, {
    ...node, question, paragraphs,
    href: node.href.replace("#", "#read-"),
    sources: sources.map(key => node.sources.find(source => source.id === key)),
  });
}

const normalize = text => text.normalize("NFKC").toLocaleLowerCase("zh-HK");
const index = new Map();
export function findReadings(query, group = "") {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  return [...readings.values()].filter(item => {
    if (group && item.group !== group) return false;
    if (!words.length) return true;
    if (!index.has(item.id)) {
      index.set(item.id, normalize([item.group, item.date, item.title, item.question, ...item.paragraphs].join(" ")));
    }
    return words.every(word => index.get(item.id).includes(word));
  });
}
