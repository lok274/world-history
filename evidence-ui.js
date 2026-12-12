import { sourceReviews } from "./source-reviews.js?v=review-1";

const reviews = new Map(sourceReviews.map(entry => [entry.url, entry]));
const sourceKinds = {
  primary: "原始史料或譯文",
  research: "研究與博物館",
  reference: "參考資料",
};

export function makeSourceList(sourceIds, sources) {
  const list = document.createElement("ul");
  list.className = "evidence-sources";

  for (const sourceId of sourceIds) {
    const source = sources.find(item => item.id === sourceId);
    const item = document.createElement("li");
    if (!source) {
      item.textContent = "來源資料待修正";
    } else {
      const link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${source.label}（另開分頁）`;
      item.append(`${sourceKinds[source.kind] ?? "資料來源"} · `, link);
      if (source.locator) {
        const locator = document.createElement("span");
        locator.className = "source-locator";
        locator.textContent = source.locator;
        item.append(locator);
      }
      const review = reviews.get(source.url);
      if (review?.status === "partial") {
        const limit = document.createElement("p");
        limit.className = "source-limit";
        const title = document.createElement("strong");
        title.textContent = "只核對到部分資料";
        limit.append(title, review.note);
        item.append(limit);
      }
    }
    list.append(item);
  }

  return list;
}

export function makeEvidenceDisclosure(claims, sources, label = "查看依據") {
  if (!claims?.length) return null;

  const disclosure = document.createElement("details");
  disclosure.className = "evidence-disclosure";
  const heading = document.createElement("summary");
  heading.textContent = `${label}（${claims.length} 項）`;
  const list = document.createElement("ul");
  list.className = "evidence-claims";

  for (const claim of claims) {
    const item = document.createElement("li");
    const detail = document.createElement("details");
    detail.className = "evidence-claim";
    const claimHeading = document.createElement("summary");
    claimHeading.textContent = `${claim.excerpt}${claim.caveat ? " · 有不確定之處" : ""}`;
    const note = document.createElement("p");
    note.textContent = claim.note;
    detail.append(claimHeading, note);
    detail.append(makeSourceList(claim.sourceIds, sources));
    item.append(detail);
    list.append(item);
  }

  disclosure.append(heading, list);
  const caveats = [...new Set(claims.map(claim => claim.caveat).filter(Boolean))];
  if (!caveats.length) return disclosure;

  const group = document.createElement("div");
  const notice = document.createElement("aside");
  notice.className = "evidence-caveat";
  const title = document.createElement("strong");
  title.textContent = "不同說法與史料限制";
  notice.append(title);
  for (const caveat of caveats) {
    const paragraph = document.createElement("p");
    paragraph.textContent = caveat;
    notice.append(paragraph);
  }
  group.append(notice, disclosure);
  return group;
}
