import { regionalHistories } from "./regional-history-data.js?v=regions-1";
import { makeSourceList } from "./evidence-ui.js?v=regions-1";

const root = document.querySelector("#regional-history-content");
if (root) {
  const picker = document.createElement("nav");
  picker.className = "region-index";
  picker.setAttribute("aria-label", "選擇地區歷史");

  for (const region of regionalHistories) {
    const article = document.createElement("article");
    article.className = "region-article";
    article.id = "history-" + region.id;
    article.setAttribute("aria-labelledby", "history-" + region.id + "-title");

    const heading = document.createElement("header");
    heading.className = "region-header";
    const title = document.createElement("h3");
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

    const jumpLinks = document.createElement("nav");
    jumpLinks.className = "region-track-index";
    jumpLinks.setAttribute("aria-label", region.title + "章節");
    const trackRoot = document.createElement("div");
    trackRoot.className = "region-tracks";
    const sourceIds = new Set(region.sources.map(source => source.id));

    for (const [trackIndex, track] of region.tracks.entries()) {
      const trackId = "history-" + region.id + "-track-" + (trackIndex + 1);
      const trackLink = document.createElement("a");
      trackLink.href = "#" + trackId;
      trackLink.textContent = track.title;
      jumpLinks.append(trackLink);

      const section = document.createElement("section");
      section.className = "regional-track";
      section.id = trackId;
      const trackTitle = document.createElement("h4");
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
        const detail = document.createElement("p");
        detail.textContent = milestone.detail;
        body.append(detail);
        if (milestone.caveat) {
          const caveat = document.createElement("p");
          caveat.className = "regional-caveat";
          caveat.textContent = "史料與用詞提示：" + milestone.caveat;
          body.append(caveat);
        }
        const invalidSource = milestone.sources.some(id => !sourceIds.has(id));
        if (invalidSource) {
          const missing = document.createElement("p");
          missing.className = "regional-caveat";
          missing.textContent = "這段的來源資料需要修正。";
          body.append(missing);
        } else {
          body.append(makeSourceList(milestone.sources, region.sources));
        }
        details.append(summary, body);
        item.append(details);
        list.append(item);
      }

      section.append(trackTitle, subtitle, list);
      trackRoot.append(section);
    }

    const regionLink = document.createElement("a");
    regionLink.className = "region-index-link";
    regionLink.href = "#history-" + region.id;
    const regionName = document.createElement("span");
    regionName.textContent = region.title;
    const regionPeriod = document.createElement("span");
    regionPeriod.textContent = region.period;
    regionLink.append(regionName, regionPeriod);
    picker.append(regionLink);
    article.append(heading, jumpLinks, trackRoot);
    root.append(article);
  }

  root.before(picker);
}
