import { readings, findReadings } from "./depth-data.js?v=deep-1";

const directory = document.querySelector("#reading-index");
const field = directory.querySelector("input");
const group = directory.querySelector("select");
const status = directory.querySelector("[role=status]");
const results = directory.querySelector("ol");
const [previous, next] = directory.querySelectorAll("button");
const pageSize = 6;
let start = 0;
let matches = [...readings.values()];

directory.querySelector(".depth-total").textContent = "搜尋全部 " + readings.size + " 篇";
for (const name of new Set(matches.map(item => item.group))) group.add(new Option(name, name));

function show(offset, move = false) {
  start = offset;
  const page = matches.slice(start, start + pageSize);
  results.start = start + 1;
  results.replaceChildren();
  for (const item of page) {
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.href = item.href;
    const subject = document.createElement("span");
    subject.textContent = item.group + " · " + item.title;
    const question = document.createElement("strong");
    question.textContent = item.question;
    link.append(subject, question);
    row.append(link);
    results.append(row);
  }
  status.textContent = matches.length
    ? "共 " + matches.length + " 篇，顯示第 " + (start + 1) + " 至 " + (start + page.length) + " 篇"
    : "找不到相符的深入篇，請試試其他字眼或選擇全部分類。";
  previous.disabled = start === 0;
  next.disabled = start + pageSize >= matches.length;
  previous.parentElement.hidden = matches.length <= pageSize;
  if (move) {
    status.focus({ preventScroll: true });
    status.scrollIntoView({ block: "start" });
  }
}
function update() {
  matches = findReadings(field.value, group.value);
  show(0);
}
field.addEventListener("input", update);
group.addEventListener("change", update);
previous.addEventListener("click", () => show(start - pageSize, true));
next.addEventListener("click", () => show(start + pageSize, true));
show(0);
directory.hidden = false;

function showDirectory() {
  if (location.hash !== "#reading-index") return;
  directory.open = true;
  directory.querySelector("summary").focus({ preventScroll: true });
  directory.scrollIntoView({ block: "start" });
}
window.addEventListener("hashchange", showDirectory);
showDirectory();
