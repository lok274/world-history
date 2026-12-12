const sourceKinds = {
  primary: "當時記錄",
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
  heading.textContent = `${label}（${claims.length} 項）${claims.some(claim => claim.caveat) ? " · 有待考證" : ""}`;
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
    if (claim.caveat) {
      const caveat = document.createElement("p");
      caveat.className = "evidence-caveat";
      const label = document.createElement("strong");
      label.textContent = "仍難確定的地方";
      caveat.append(label, claim.caveat);
      detail.append(caveat);
    }
    detail.append(makeSourceList(claim.sourceIds, sources));
    item.append(detail);
    list.append(item);
  }

  disclosure.append(heading, list);
  return disclosure;
}
