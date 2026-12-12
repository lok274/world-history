import { events } from "./events.js?v=links-1";
import { figures } from "./figures.js?v=review-1";
import { regionalHistories } from "./regional-history-data.js?v=links-1";
import { eventConnections } from "./connections-events.js?v=links-1";
import { regionConnections } from "./connections-regions.js?v=links-1";
import { personConnections } from "./connections-people.js?v=links-1";
import { bridgeConnections } from "./connections-bridges.js?v=links-1";

export const connections = [
  {
    from: "americas-andes-colonial", to: "potosi", kind: "influence",
    title: "誰在波托西的銀礦工作？",
    explanation: "西班牙殖民政府徵用安第斯原住民的勞力。到了 1570 年代，政府規定山區社群輪流派人到波托西採礦，礦主因而有了定期補充的人手。礦場也會另外僱用領薪工人。",
    caveat: "1545 年是殖民時期開始開採的年份，當時還未實行這套輪派制度。",
    sources: [["americas-andes-colonial", "nmai-inka"], ["potosi", "cambridge-potosi"]],
  },
  {
    from: "china-ming", to: "manila-galleons", kind: "exchange",
    title: "明代商人為何願意收美洲白銀？",
    explanation: "明代紙幣逐漸失去信用，政府收稅和商人交易都愈來愈常用白銀。中國本地的供應追不上需求。商人透過馬尼拉把絲綢和瓷器賣到美洲，換回正好用得上的白銀。",
    caveat: "日本銀礦也曾供應中國市場。馬尼拉帆船貿易一直延續到清代。",
    sources: [["china-ming", "ming-silver"], ["china-ming", "met-1400-1600"], ["manila-galleons", "met-manila"]],
  },
  {
    from: "china-qing", to: "manila-galleons", kind: "exchange",
    title: "華南的銀元與墨西哥的藍白陶器",
    explanation: "十八世紀二十年代，華南已有人用墨西哥銀元買賣。沿相反方向越洋的中國瓷器，有些就留在墨西哥。普埃布拉的陶工參考瓷器上的藍白裝飾，畫出本地陶器的花紋。",
    caveat: "歐洲流行的藍白陶器也可能影響了當地陶工。單憑配色很難判斷一件作品的來歷。",
    sources: [["china-qing", "qing-silver"], ["manila-galleons", "met-manila"], ["manila-galleons", "met-puebla"]],
  },
  {
    from: "southeast-asia-manila", to: "china-qing", kind: "influence",
    title: "一枚銀元如何省下秤銀的費用？",
    explanation: "美洲白銀經菲律賓等地進入華南。若用銀塊做大宗買賣，商人可能要付錢請人秤重和證明分量。墨西哥銀元的含銀重量比較穩定，買賣雙方信得過，就能省下這筆費用。",
    caveat: "馬尼拉只是白銀流入中國的其中一個中轉站。日常小額買賣仍常用銅錢。",
    sources: [["southeast-asia-manila", "se-met-manila"], ["china-qing", "qing-silver"]],
  },
  {
    from: "africa-atlantic-slavery", to: "haitian-revolution", kind: "influence",
    title: "被販運到加勒比海的人如何組織反抗？",
    explanation: "在被販運到法屬美洲的非洲人之中，多數被送到聖多明戈。有人逃到山上，也有人在種植園裏策劃反抗。1791 年，種植園領工布克曼等人聯合起來，發動了規模更大的起義。",
    caveat: "參與者有不同的經歷和訴求。奴隸貿易的規模本身無法解釋革命為何在這一年爆發。",
    sources: [["africa-atlantic-slavery", "af-slavevoyages"], ["haitian-revolution", "duke-declaration"], ["haitian-revolution", "loc-haiti"]],
  },
  {
    from: "europe-british-abolition", to: "africa-atlantic-slavery", kind: "influence",
    title: "英國禁販後，為何奴隸船仍在航行？",
    explanation: "1807 年英國禁止奴隸貿易，禁令只管得到部分船隻。從 1810 年起，英國陸續跟其他國家訂約，取得截查更多船隻的權力。販運仍持續數十年，直至古巴、巴西等地加強打擊才大幅減少。",
    caveat: "禁止販運和解放已被奴役的人是兩件事。英國殖民地的奴隸制又延續了多年。",
    sources: [["europe-british-abolition", "eu-abolition-limits"], ["africa-atlantic-slavery", "af-slavevoyages"]],
  },
  ...eventConnections, ...regionConnections, ...personConnections, ...bridgeConnections,
];

// The order here is for reading. Only the individual edges encode direction.
export const guides = [
  { id: "silver", title: "白銀與瓷器", steps: ["potosi", "manila-galleons", "china-qing", "southeast-asia-manila"] },
  { id: "freedom", title: "革命與廢奴", steps: ["caribbean-1492", "atlantic-slave-trade", "haitian-revolution", "europe-french-revolution"] },
  { id: "sea", title: "印度洋商路", steps: ["africa-great-zimbabwe", "africa-kilwa", "china-song-liao-jin-yuan"] },
  { id: "silk", title: "從綠洲到奈良", steps: ["central-asia-sogdian-cities", "central-asia-turkic-khaganates", "china-fragmentation-sui-tang", "east-asia-nara-heian"] },
  { id: "opium", title: "殖民與鴉片", steps: ["person-shah-alam-ii", "bengal-diwani", "first-opium-war", "person-lin-zexu"] },
  { id: "pacific", title: "太平洋的翻譯", steps: ["person-tupaia", "tupaia", "waitangi", "oceania-heke"] },
];

export const nodes = new Map();
for (const { id, title, date, sources } of events) {
  nodes.set(id, { id, title, date, sources, group: "時間線", href: "./index.html#" + id });
}
for (const figure of figures) {
  const id = "person-" + figure.id;
  nodes.set(id, { id, title: figure.name, date: figure.years, sources: figure.sources,
    group: "人物故事", href: "./index.html#" + id });
}
for (const region of regionalHistories) {
  const byId = new Map(region.sources.map(source => [source.id, source]));
  for (const track of region.tracks) {
    for (const { id, title, date, sources } of track.milestones) {
      if (id) nodes.set(id, { id, title, date, sources: sources.map(key => byId.get(key)),
        group: region.title, href: "./region.html?region=" + region.id + "#" + id });
    }
  }
}

const adjacency = new Map();
const priority = ["exchange", "influence", "context", "comparison"];
for (const edge of connections) {
  for (const id of [edge.from, edge.to]) {
    if (!adjacency.has(id)) adjacency.set(id, []);
    adjacency.get(id).push(edge);
  }
}
for (const links of adjacency.values()) {
  links.sort((a, b) => priority.indexOf(a.kind) - priority.indexOf(b.kind));
}

export const linksFor = id => adjacency.get(id) ?? [];
export const otherId = (edge, id) => edge.from === id ? edge.to : edge.from;
export const relationHref = edge => "./connections.html#" + edge.from + "/" + edge.to;

export function sourcesFor(edge) {
  const sources = new Map();
  for (const [id, key] of edge.sources) {
    const source = nodes.get(id).sources.find(item => item.id === key);
    // Source IDs are local to each article, while the same URL can occur in both.
    sources.set(source.url, { ...source, id: id + "/" + key });
  }
  return [...sources.values()];
}

export function readSelection(hash) {
  const [first, second, third] = hash.replace(/^#/, "").split("/");
  const guide = guides.find(item => first === "guide" && item.id === second);
  if (guide || !first) {
    const active = guide ?? guides[0];
    const step = /^[1-9]\d*$/.test(third) && Number(third) < active.steps.length ? Number(third) : 1;
    return { guide: active, step, root: active.steps[step - 1], target: active.steps[step] };
  }
  const root = linksFor(first).length ? first : guides[0].steps[0];
  const links = linksFor(root);
  const target = links.some(edge => otherId(edge, root) === second) ? second : otherId(links[0], root);
  return { root, target };
}
