import { regionalHistories } from "./regional-history-data.js?v=deep-1";
import { renderRegion, openMilestoneFromHash } from "./regional-history.js?v=deep-1";
import { openReading } from "./depth-ui.js?v=deep-1";

const root = document.querySelector("#regional-history-content");
const regionId = new URLSearchParams(location.search).get("region");
const region = regionalHistories.find(item => item.id === regionId);

if (region) {
  const article = renderRegion(region, 1);
  root.append(article);
  document.title = `${region.title}｜世界歷史`;
  document.querySelector('meta[name="description"]').content = region.introduction;
  function showHashTarget() {
    if (location.hash.startsWith("#read-")) return openReading();
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !article.contains(target)) return;
    if (target.classList.contains("regional-milestone")) {
      openMilestoneFromHash();
      return;
    }
    if (target.classList.contains("region-diagram")) target.open = true;
    target.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", showHashTarget);
  showHashTarget();
} else {
  document.title = "找不到地區｜世界歷史";
  const heading = document.createElement("h1");
  heading.textContent = "找不到這個地區";
  const message = document.createElement("p");
  message.textContent = "這個地區網址可能有誤。";
  const link = document.createElement("a");
  link.href = "./index.html#regional-history";
  link.textContent = "返回地區目錄";
  root.append(heading, message, link);
}
