import { appendParagraphs, readingLinks } from "./reading.js?v=review-1";
import { regionalHistories } from "./regional-history-data.js?v=deep-1";
import { makeSourceList } from "./evidence-ui.js?v=deep-1";
import { figuresByMilestone } from "./figures.js?v=review-1";
import { renderRegionDiagram } from "./region-diagram.js?v=review-1";
import { appendConnections } from "./connection-ui.js?v=deep-1";
import { readingPanel } from "./depth-ui.js?v=deep-1";

export function renderRegion(region, titleLevel = 1) {
    const article = document.createElement("article");
    article.className = "region-article";
    article.id = "history-" + region.id;
    article.setAttribute("aria-labelledby", "history-" + region.id + "-title");

    const heading = document.createElement("header");
    heading.className = "region-header";
    const title = document.createElement("h" + titleLevel);
    title.id = "history-" + region.id + "-title";
    title.textContent = region.title;
    const period = document.createElement("p");
    period.className = "region-period";
    period.textContent = region.period;
    const introduction = document.createElement("p");
    introduction.className = "region-introduction";
    introduction.textContent = region.introduction;
    heading.append(title, period, introduction);
    if (region.scopeNote) {
      const note = document.createElement("p");
      note.className = "region-scope-note";
      note.textContent = region.scopeNote;
      heading.append(note);
    }

    const trackRoot = document.createElement("div");
    trackRoot.className = "region-tracks";
    const sourceIds = new Set(region.sources.map(source => source.id));

    for (const [trackIndex, track] of region.tracks.entries()) {
      const trackId = "history-" + region.id + "-track-" + (trackIndex + 1);
      const section = document.createElement("section");
      section.className = "regional-track";
      section.id = trackId;
      const trackTitle = document.createElement("h" + (titleLevel + 1));
      trackTitle.textContent = track.title;
      const subtitle = document.createElement("p");
      subtitle.className = "regional-track-subtitle";
      subtitle.textContent = track.subtitle;
      const list = document.createElement("ol");
      list.className = "regional-timeline";

      for (const milestone of track.milestones) {
        const item = document.createElement("li");
        const details = document.createElement("details");
        details.className = "regional-milestone";
        if (milestone.id) details.id = milestone.id;
        const summary = document.createElement("summary");
        const text = document.createElement("span");
        text.className = "regional-milestone-heading";
        const date = document.createElement("span");
        date.className = "regional-date";
        date.textContent = milestone.date;
        const name = document.createElement("span");
        name.className = "regional-milestone-title";
        name.textContent = milestone.title;
        const blurb = document.createElement("span");
        blurb.className = "regional-milestone-summary";
        blurb.textContent = milestone.summary;
        text.append(date, name, blurb);
        const toggle = document.createElement("span");
        toggle.className = "regional-milestone-toggle";
        toggle.setAttribute("aria-hidden", "true");
        summary.append(text, toggle);

        const body = document.createElement("div");
        body.className = "regional-milestone-content";
        appendParagraphs(body, milestone.detail);
        if (milestone.caveat) {
          const caveat = document.createElement("p");
          caveat.className = "regional-caveat";
          const label = document.createElement("strong");
          label.textContent = "不同說法與史料限制";
          caveat.append(label, milestone.caveat);
          body.append(caveat);
        }
        body.append(readingPanel(milestone.id));
        appendConnections(body, milestone.id, "h" + (titleLevel + 2));
        const invalidSource = milestone.sources.some(id => !sourceIds.has(id));
        if (invalidSource) {
          const missing = document.createElement("p");
          missing.className = "regional-caveat";
          missing.textContent = "這段的來源資料需要修正。";
          body.append(missing);
        } else {
          body.append(makeSourceList(milestone.sources, region.sources));
        }
        const people = figuresByMilestone.get(milestone.id);
        if (people?.length) {
          const heading = document.createElement("h" + (titleLevel + 2));
          heading.className = "regional-people-title";
          heading.textContent = "相關人物";
          const list = document.createElement("ul");
          list.className = "regional-people-list";
          for (const { figure, relation } of people) {
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = "./index.html#person-" + figure.id;
            link.textContent = figure.name;
            item.append(link);
            if (relation === "context") item.append(" · 背景關聯");
            list.append(item);
          }
          body.append(heading, list);
        }
        body.append(readingLinks("#" + article.id + "-diagram"));
        details.append(summary, body);
        item.append(details);
        list.append(item);
      }

      section.append(trackTitle, subtitle, list);
      trackRoot.append(section);
    }

    article.append(heading, renderRegionDiagram(region), trackRoot, readingLinks("./index.html#regional-history"));
    return article;
}

export function openMilestoneFromHash() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.classList.contains("regional-milestone")) return;
  target.open = true;
  target.querySelector("summary").focus({ preventScroll: true });
  target.scrollIntoView({ block: "start" });
}

const root = document.querySelector("#regional-history-content");
if (root && document.body.dataset.page !== "region") {
  const picker = document.createElement("nav");
  picker.className = "region-index";
  picker.setAttribute("aria-label", "選擇地區歷史");
  const legacyHashes = new Map();

  for (const region of regionalHistories) {
    const regionLink = document.createElement("a");
    regionLink.className = "region-index-link";
    regionLink.href = "./region.html?region=" + region.id;
    const regionName = document.createElement("span");
    regionName.textContent = region.title;
    const regionPeriod = document.createElement("span");
    regionPeriod.textContent = region.period;
    regionLink.append(regionName, regionPeriod);
    picker.append(regionLink);

    legacyHashes.set("history-" + region.id, region.id);
    legacyHashes.set("history-" + region.id + "-title", region.id);
    region.tracks.forEach((track, index) => {
      legacyHashes.set("history-" + region.id + "-track-" + (index + 1), region.id);
      track.milestones.forEach(milestone => {
        if (milestone.id) legacyHashes.set(milestone.id, region.id);
      });
    });
  }

  root.before(picker);

  function redirectLegacyHash() {
    const regionId = legacyHashes.get(location.hash.slice(1));
    if (!regionId) return;
    location.replace(new URL("./region.html?region=" + regionId + location.hash, location.href));
  }
  window.addEventListener("hashchange", redirectLegacyHash);
  redirectLegacyHash();
}
