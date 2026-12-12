import "./reading.js?v=review-1";
import { figures } from "./figures.js?v=review-1";
import { regionalHistories } from "./regional-history-data.js?v=review-1";
import { makeSourceList } from "./evidence-ui.js?v=review-1";
import { personCards, timeCards } from "./game-cards.js?v=play-1";
import {
  advance, canSubmit, caseById, chronological, eventById, isCorrect, moveCard,
  newGame, pairCard, readGame, retryMissed, submit, writeGame,
} from "./game-logic.js?v=play-1";

const $ = selector => document.querySelector(selector);
const panel = $("#panel");
const stages = ["時間旅行", "歷史人物配對", "史料偵探"];
const icons = ["hourglass", "people", "scroll"];
const times = new Map(timeCards.map(card => [card.id, card]));
const people = new Map(personCards.map(card => [card.id, card]));
const figuresById = new Map(figures.map(figure => [figure.id, figure]));
const regions = new Map(regionalHistories.map(region => [region.id, region]));
let game = readGame();

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function icon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", "#" + name);
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("game-icon");
  svg.append(use);
  return svg;
}

function button(label, action, className = "game-button") {
  const node = element("button", className, label);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function save() {
  $("#save-status").textContent = writeGame(game) ? "已儲存進度" : "瀏覽器未能儲存，只限本頁遊玩";
}

function announce(message) {
  $("#announcement").textContent = message;
}

function showHome() {
  $("#session").hidden = true;
  $("#welcome").hidden = false;
  const play = $("#play");
  play.disabled = false;
  play.textContent = !game || game.stage === 3 ? "開始闖關" : "繼續第 " + (game.stage + 1) + " 關";
  play.append(icon("arrow"));
  $("#last-result").hidden = game?.stage !== 3;
  $("#game-title").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function start() {
  game = newGame(game);
  save();
  render();
}

function renderProgress() {
  const trail = $(".trail");
  trail.replaceChildren();
  for (const [i, label] of stages.entries()) {
    const step = element("li", "trail-step");
    const done = game.first[i] !== null;
    const badge = element("span", "trail-seal");
    badge.append(icon(icons[i]));
    if (done) {
      step.classList.add("stamped");
      badge.append(icon("check"));
    }
    if (game.stage === i) step.setAttribute("aria-current", "step");
    const text = element("span", "trail-label", label);
    const status = done ? "已蓋章" : "未完成";
    step.append(badge, text, element("span", "screen-reader", status));
    trail.append(step);
  }
}

function toggleHint() {
  game.hint = !game.hint;
  save();
  updateHint();
  announce(game.hint ? "已顯示提示" : "已收起提示");
}

function updateHint() {
  const control = $(".hint-button");
  control.replaceChildren(icon("bulb"), game.hint ? "收起提示" : "睇提示");
  control.setAttribute("aria-expanded", String(game.hint));
  panel.querySelectorAll(".card-hint").forEach(hint => { hint.hidden = !game.hint; });
}

function updateSubmit() {
  $(".confirm").disabled = !canSubmit(game);
}

function renderTask() {
  const titleBar = element("div", "task-heading");
  const title = element("h2", "", stages[game.stage]);
  titleBar.append(title, button("睇提示", toggleHint, "hint-button"));
  const instructions = [
    "將三件史事由早到晚排列。拖動左邊的把手，或按上下箭嘴移動。",
    "先揀一位人物，再點選相符的事蹟。想改答案，可以重新配對。",
    "讀一讀這段材料，再選出最有根據的答案。",
  ];
  panel.append(titleBar, element("p", "instructions", instructions[game.stage]));
  const board = element("div", "board");
  const actions = element("div", "stage-actions");
  const confirm = button("確認答案", () => {
    submit(game);
    save();
    render();
  }, "game-button confirm");
  confirm.append(icon("arrow"));
  actions.append(confirm);
  panel.append(board, actions);
  [timeTask, peopleTask, detectiveTask][game.stage](board);
  updateHint();
  updateSubmit();
  return title;
}

function timeTask(board) {
  const list = element("ol", "time-list");
  board.append(list);
  function move(from, to) {
    if (from === to) return;
    moveCard(game, from, to);
    const row = list.children[from];
    if (from < to) list.children[to].after(row);
    else list.children[to].before(row);
    updatePositions();
    save();
    announce(times.get(game.time[to]).label + "，已移至第 " + (to + 1) + " 位");
  }
  function updatePositions() {
    [...list.children].forEach((row, i) => {
      row.querySelector(".position").textContent = ["最早", "中間", "最晚"][i];
      row.querySelector(".move-up").disabled = i === 0;
      row.querySelector(".move-down").disabled = i === 2;
    });
  }
  for (const id of game.time) {
    const card = times.get(id);
    const row = element("li", "time-row");
    const handle = element("span", "drag-handle");
    handle.append(icon("grip"));
    handle.setAttribute("aria-hidden", "true");
    const content = element("div", "time-label");
    content.append(element("span", "position"), element("strong", "", card.label),
      element("span", "card-hint", card.hint));
    const controls = element("div", "move-controls");
    for (const delta of [-1, 1]) {
      const direction = delta < 0 ? "up" : "down";
      const control = button("", () => {
        const from = game.time.indexOf(id);
        move(from, from + delta);
        const focus = control.disabled ? controls.querySelector("button:enabled") : control;
        focus.focus({ preventScroll: true });
        row.scrollIntoView({ block: "nearest" });
      }, "move-" + direction);
      control.setAttribute("aria-label", (delta < 0 ? "上移" : "下移") + card.label);
      control.append(icon("arrow"));
      controls.append(control);
    }
    row.append(handle, content, controls);
    list.append(row);
    enableDrag(handle, row, list, move);
  }
  updatePositions();
}

function enableDrag(handle, row, list, move) {
  handle.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    const rows = [...list.children];
    const from = rows.indexOf(row);
    const initialY = event.clientY;
    const centers = rows.map(item => {
      const rect = item.getBoundingClientRect();
      return rect.y + rect.height / 2;
    });
    let to = from;
    const drag = new AbortController();
    const options = { signal: drag.signal };
    handle.setPointerCapture(event.pointerId);
    row.classList.add("dragging");
    handle.addEventListener("pointermove", e => {
      if (e.pointerId !== event.pointerId) return;
      const delta = e.clientY - initialY;
      const y = centers[from] + delta;
      const distances = centers.map(center => Math.abs(center - y));
      to = distances.indexOf(Math.min(...distances));
      row.style.transform = "translateY(" + delta + "px)";
      rows.forEach((item, i) => item.classList.toggle("drop-target", i === to && to !== from));
    }, options);
    function finish(e) {
      if (e.pointerId !== event.pointerId) return;
      drag.abort();
      row.classList.remove("dragging");
      row.style.transform = "";
      rows.forEach(item => item.classList.remove("drop-target"));
      if (e.type === "pointerup") move(from, to);
    }
    for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
      handle.addEventListener(name, finish, options);
    }
  });
}

function peopleTask(board) {
  const names = element("div", "name-cards");
  const clues = element("div", "clue-cards");
  const status = element("p", "pair-count");
  const nameOf = id => figuresById.get(id).name;
  function update() {
    [...names.children].forEach((card, i) => {
      const id = game.names[i];
      const at = game.pairs.indexOf(id);
      card.setAttribute("aria-pressed", String(game.selected === id));
      card.querySelector("small").textContent = at < 0 ? "待配對" : "已配對 " + (at + 1);
    });
    [...clues.children].forEach((card, i) => {
      const id = game.pairs[i];
      card.classList.toggle("paired", !!id);
      card.querySelector(".assigned").textContent = id ? nameOf(id) : "未配對";
    });
    status.classList.toggle("choosing", !!game.selected);
    status.textContent = game.selected ? "已揀選「" + nameOf(game.selected) + "」，請點選事蹟。"
      : "已配對 " + game.pairs.filter(Boolean).length + " / 3";
    updateSubmit();
  }
  for (const id of game.names) {
    const card = button("", () => {
      game.selected = game.selected === id ? null : id;
      update();
      save();
      announce(status.textContent);
    }, "name-card");
    card.append(element("strong", "", nameOf(id)), element("small"));
    names.append(card);
  }
  game.clues.forEach((id, i) => {
    const card = button("", () => {
      if (!game.selected) {
        status.textContent = "請先在上方揀一位人物。";
        announce(status.textContent);
        names.querySelector("button").focus();
        return;
      }
      pairCard(game, i);
      update();
      save();
      announce(nameOf(game.pairs[i]) + "已配對第 " + (i + 1) + " 項事蹟。" + status.textContent);
    }, "clue-card");
    const body = element("span");
    body.append(people.get(id).clue, element("span", "card-hint", people.get(id).hint));
    card.append(element("span", "card-number", String(i + 1)), body, element("span", "assigned"));
    clues.append(card);
  });
  board.append(names, status, clues);
  update();
}

function detectiveTask(board) {
  const item = caseById.get(game.caseId);
  const evidence = element("div", "document-card");
  const caption = element("strong", "document-heading");
  caption.append(icon("scroll"), regions.get(item.regionId).title + " · 史料摘要");
  evidence.append(caption, element("p", "", item.evidence));
  const choices = element("fieldset", "case-choices");
  choices.append(element("legend", "", item.prompt), element("p", "card-hint", item.hint));
  for (const index of game.options) {
    const label = element("label");
    const radio = element("input");
    radio.type = "radio";
    radio.name = "conclusion";
    radio.checked = game.choice === index;
    radio.addEventListener("change", () => {
      game.choice = index;
      updateSubmit();
      save();
    });
    label.append(radio, item.options[index]);
    choices.append(label);
  }
  board.append(evidence, choices);
}

function answerCard(title, description, card, sources, href, correction = "") {
  const article = element("article", "answer-card");
  article.append(element("h3", "", title));
  if (correction) article.append(element("p", "correction", correction));
  if (description) article.append(element("p", "", description));
  article.append(element("p", "explanation-text", card.explanation));
  const more = element("div", "answer-links");
  const link = element("a", "", "閱讀相關篇章 ↗");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "閱讀「" + title + "」相關篇章（另開分頁）");
  const sourcesBox = element("details");
  sourcesBox.append(element("summary", "", "查看史料"), makeSourceList(card.sourceIds, sources));
  more.append(link, sourcesBox);
  article.append(more);
  return article;
}

function answers(stage) {
  const list = element("div", "answers");
  if (stage === 0) {
    chronological(game.time).forEach((id, i) => {
      const item = eventById.get(id);
      const card = times.get(id);
      const position = game.time.indexOf(id);
      const correction = i === position ? "" : "你排在第 " + (position + 1) + " 位，正確是第 " + (i + 1) + " 位。";
      list.append(answerCard(item.date + "　" + card.label, "", card, item.sources, "./index.html#" + id, correction));
    });
  } else if (stage === 1) {
    game.clues.forEach((id, i) => {
      const figure = figuresById.get(id);
      const card = people.get(id);
      const matched = figuresById.get(game.pairs[i]);
      const correction = matched.id === id ? "" : "你揀了" + matched.name + "。";
      list.append(answerCard((i + 1) + "　" + figure.name, card.clue, card, figure.sources,
        "./index.html#person-" + id, correction));
    });
  } else {
    const item = caseById.get(game.caseId);
    const region = regions.get(item.regionId);
    const correct = item.options[item.answerIndex];
    const correction = game.choice === item.answerIndex ? "" : "你揀了「" + item.options[game.choice] + "」。";
    list.append(answerCard("最有根據的答案是「" + correct + "」", item.evidence, item, region.sources,
      "./region.html?region=" + region.id + "#" + item.id, correction));
  }
  return list;
}

function renderFeedback() {
  const correct = isCorrect(game);
  const header = element("div", "feedback-header");
  const seal = element("span", "earned-stamp");
  seal.append(icon(icons[game.stage]), "已完成");
  const body = element("div");
  const title = element("h2", "", correct ? "答啱了！" : "一齊睇吓答案");
  body.append(title, element("p", "", correct ? "你已掌握這一關。" : "完成這一局後，可以再試這一關。"));
  header.append(seal, body);
  panel.append(header, answers(game.stage));
  const last = game.stage === 2 || (game.retry && game.mastered.slice(game.stage + 1).every(Boolean));
  const next = button(last ? "查看成績" : "下一關", () => {
    advance(game);
    save();
    render();
  });
  next.append(icon("arrow"));
  const actions = element("div", "stage-actions");
  actions.append(next);
  panel.append(actions);
  return title;
}

function renderReport() {
  const score = game.first.filter(Boolean).length;
  const missed = game.mastered.filter(value => !value).length;
  const title = element("h2", "", missed ? "三枚印章集齊了" : "三關都掌握了！");
  const intro = element("div", "report-heading");
  const summary = "首次答啱 " + score + " / 3 關" + (missed ? "，還有 " + missed + " 關可以重試。" :
    score === 3 ? "，全部答啱！" : "，其餘已在重試時答啱。");
  const visited = regions.size - game.deck.length % regions.size;
  const region = regions.get(caseById.get(game.caseId).regionId);
  intro.append(title, element("p", "", summary),
    element("p", "region-progress", "史料偵探 · " + region.title + "　這輪已探索 " + visited + " / " + regions.size + " 區"));
  panel.append(intro);
  const actions = element("div", "report-actions");
  if (missed) {
    actions.append(button("重試錯題", () => {
      retryMissed(game);
      save();
      render();
    }));
  }
  actions.append(button("再玩一局", start, missed ? "secondary-button" : "game-button"));
  panel.append(actions, element("h3", "review-heading", "答案回顧"));
  for (const [i, name] of stages.entries()) {
    const row = element("details", "report-item");
    const label = element("summary");
    const result = game.first[i] ? "首次答啱" : game.mastered[i] ? "重試答啱" : "再溫習";
    label.append(name, element("span", game.mastered[i] ? "right" : "revisit", result));
    row.append(label, answers(i));
    panel.append(row);
  }
  return title;
}

function render() {
  $("#welcome").hidden = true;
  $("#session").hidden = false;
  renderProgress();
  panel.replaceChildren();
  const done = game.stage === 3;
  const step = (game.retry ? "重試錯題" : "第 " + (game.stage + 1) + " 關") +
    (game.marked ? "　·　" + stages[game.stage] : "");
  panel.append(element("p", "kicker", done ? "歷史探險家　·　闖關成績" : step));
  const title = done ? renderReport() : game.marked ? renderFeedback() : renderTask();
  title.id = "stage-title";
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
  $("#session").scrollIntoView({ block: "start" });
}

$("#play").addEventListener("click", () => {
  if (game && game.stage < 3) render();
  else start();
});
$("#last-result").addEventListener("click", render);
$(".back-game").addEventListener("click", showHome);
if (game) {
  $("#save-status").textContent = "已還原進度";
  render();
} else {
  showHome();
}
