const preferenceKey = "world-history:reading-size";
const sizes = new Map([["standard", "標準"], ["large", "大字"], ["extra", "特大"]]);

function setUpReadingSize() {
  const picker = document.createElement("fieldset");
  picker.className = "reading-size";
  const legend = document.createElement("legend");
  legend.textContent = "字級";
  picker.append(legend);
  for (const [value, name] of sizes) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "reading-size";
    input.value = value;
    const text = document.createElement("span");
    text.textContent = name;
    label.append(input, text);
    picker.append(label);
  }
  document.querySelector(".header-inner").append(picker);

  function restoreSize() {
    let saved;
    try {
      saved = localStorage.getItem(preferenceKey);
    } catch {
      return;
    }
    const size = sizes.has(saved) ? saved : "standard";
    document.documentElement.dataset.readingSize = size;
    picker.querySelector('input[value="' + size + '"]').checked = true;
  }
  picker.querySelector("input").checked = true;
  restoreSize();
  window.addEventListener("pageshow", event => {
    if (event.persisted) restoreSize();
  });
  picker.addEventListener("change", event => {
    const size = event.target.value;
    document.documentElement.dataset.readingSize = size;
    try {
      localStorage.setItem(preferenceKey, size);
    } catch {
      // The current page remains adjustable when storage is unavailable.
    }
  });
}

setUpReadingSize();

export function appendParagraphs(parent, text) {
  for (const part of text.trim().split(/\n\s*\n/)) {
    const paragraph = document.createElement("p");
    paragraph.textContent = part;
    parent.append(paragraph);
  }
}

export function readingLinks(indexHref) {
  const links = document.createElement("div");
  links.className = "reading-links";
  for (const [href, label] of [[indexHref, "返回目錄"], ["#top", "返回頁首"]]) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    links.append(link);
  }
  return links;
}
