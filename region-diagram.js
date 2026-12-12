export const diagramExamples = {
  china: [["china-neolithic", "china-shang", "china-song-liao-jin-yuan", "china-qing"]],
  americas: [["americas-cahokia"], ["americas-haiti"], ["americas-chimu-inka"]],
  "east-asia": [["east-asia-korean-kingdoms"], ["east-asia-meiji-ainu"], ["east-asia-mongol-empire"]],
  "southeast-asia": [["southeast-asia-angkor"], ["southeast-asia-banda"]],
  "south-asia": [["south-asia-indus"], ["south-asia-chola"], ["south-asia-1857"]],
  "west-asia": [["west-asia-uruk"], ["west-asia-early-islam"], ["west-asia-tanzimat"]],
  "central-asia": [["central-asia-sarazm"], ["central-asia-sogdian-cities"], ["central-asia-timur"], ["central-asia-andijan-1898"]],
  africa: [["africa-egypt"], ["africa-timbuktu"], ["africa-great-zimbabwe"], ["africa-adwa"]],
  europe: [["europe-roman-empire"], ["europe-kyivan-rus"], ["europe-atlantic-expansion"], ["europe-industrial-work"]],
  oceania: [["oceania-australia-first-peoples"], ["oceania-tupaia"], ["oceania-waitangi"]],
};

function span(className, value) {
  const element = document.createElement("span");
  element.className = className;
  element.textContent = value;
  return element;
}

export function renderRegionDiagram(region) {
  const figure = document.createElement("figure");
  figure.className = "region-diagram";
  figure.id = "history-" + region.id + "-diagram";

  const caption = document.createElement("figcaption");
  caption.className = "region-diagram-caption";
  const title = document.createElement("h2");
  title.className = "region-diagram-title";
  title.textContent = region.title + "脈絡圖";
  const note = document.createElement("p");
  note.className = "region-diagram-note";
  note.textContent = "點主題或史事查看詳情；手機可左右掃。編號與連線只表示閱讀分組，並非因果或年代先後。";
  caption.append(title, note);

  const nav = document.createElement("nav");
  nav.className = "region-diagram-nav";
  nav.setAttribute("aria-label", region.title + "圖解入口");
  nav.tabIndex = 0;
  const hub = document.createElement("p");
  hub.className = "region-diagram-root";
  hub.textContent = region.title;
  const branches = document.createElement("ul");
  branches.className = "region-diagram-branches";

  region.tracks.forEach((track, trackIndex) => {
    const branch = document.createElement("li");
    branch.className = "region-diagram-branch";
    const trackLink = document.createElement("a");
    trackLink.className = "region-diagram-track";
    trackLink.href = "#history-" + region.id + "-track-" + (trackIndex + 1);
    trackLink.append(
      span("region-diagram-index", String(trackIndex + 1).padStart(2, "0")),
      span("region-diagram-track-title", track.title),
    );

    const examples = document.createElement("ul");
    examples.className = "region-diagram-examples";
    for (const id of diagramExamples[region.id]?.[trackIndex] ?? []) {
      const milestone = track.milestones.find(item => item.id === id);
      if (!milestone) continue;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.className = "region-diagram-example";
      link.href = "#" + milestone.id;
      link.append(
        span("region-diagram-date", milestone.date),
        span("region-diagram-name", milestone.title),
      );
      item.append(link);
      examples.append(item);
    }

    branch.append(trackLink, examples);
    branches.append(branch);
  });

  nav.append(hub, branches);
  nav.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a");
    if (!link || !nav.contains(link)) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    if (target.classList.contains("regional-milestone")) target.open = true;
    if (location.hash === link.hash) {
      if (target.classList.contains("regional-milestone")) {
        target.querySelector("summary").focus({ preventScroll: true });
      }
      target.scrollIntoView({ block: "start" });
    }
  });
  figure.append(caption, nav);
  return figure;
}
