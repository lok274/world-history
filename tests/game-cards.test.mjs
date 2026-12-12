import test from "node:test";
import assert from "node:assert/strict";
import { personCards, timeCards } from "../game-cards.js";
import { figures } from "../figures.js";
import { events } from "../events.js";
import { sourceReviews } from "../source-reviews.js";

const singleYearEvents = events.filter(event => event.start === event.end);
const reviews = new Map(sourceReviews.map(review => [review.url, review.status]));

function checkDeck(cards, records, prompt) {
  const byId = new Map(records.map(record => [record.id, record]));
  assert.equal(cards.length, records.length);
  assert.deepEqual(new Set(cards.map(card => card.id)), new Set(byId.keys()));
  assert.equal(new Set(cards.map(card => card[prompt])).size, cards.length, "Repeated question");

  for (const card of cards) {
    const record = byId.get(card.id);
    for (const key of [prompt, "hint", "explanation"]) {
      assert.equal(typeof card[key], "string", `${card.id}: missing ${key}`);
      assert.ok(card[key].trim() && card[key] === card[key].trim(), `${card.id}: invalid ${key}`);
    }
    assert.ok(Array.isArray(card.sourceIds) && card.sourceIds.length, `${card.id}: no citations`);
    assert.equal(new Set(card.sourceIds).size, card.sourceIds.length, `${card.id}: repeated citation`);
    for (const id of card.sourceIds) {
      const source = record.sources.find(item => item.id === id);
      assert.ok(source, `${card.id}: ${id} is not a source for this record`);
      assert.equal(reviews.get(source.url), "checked", `${card.id}: unverified citation ${id}`);
    }
  }
}

test("each of the 19 figures has a unique clue with checked sources and no name in the question", () => {
  assert.equal(personCards.length, 19);
  checkDeck(personCards, figures, "clue");
  for (const card of personCards) {
    const figure = figures.find(item => item.id === card.id);
    const visible = (card.clue + card.hint).normalize("NFKC").replace(/\s/g, "");
    for (const part of figure.name.split("・")) {
      assert.ok(!visible.includes(part), `${card.id}: prompt gives away ${part}`);
    }
    assert.match(card.clue, /^[^。！？\n]+。$/, card.id);
  }
});

test("the 9 timeline cards cover only single-year events and give correct time hints without the year", () => {
  assert.equal(timeCards.length, 9);
  checkDeck(timeCards, singleYearEvents, "label");
  for (const card of timeCards) {
    const { start: year } = singleYearEvents.find(event => event.id === card.id);
    assert.ok(Number.isInteger(year), card.id);
    const visible = (card.label + card.hint).normalize("NFKC").replace(/\s/g, "");
    assert.doesNotMatch(visible, /\d{4}|[〇零一二三四五六七八九]{4}/u, card.id);
    assert.ok(card.hint.includes(`${Math.ceil(year / 100)} 世紀`), card.id);
    const decade = card.hint.match(/(\d+) 年代/);
    if (decade) assert.equal(Number(decade[1]), Math.floor((year % 100) / 10) * 10, card.id);
    if (card.hint.includes("上半葉")) assert.ok(year % 100 <= 50, card.id);
    if (card.hint.includes("最後十年")) assert.ok(year % 100 > 90, card.id);
  }
});

test("Potosí dates the start of colonial mining, distinct from later compulsory labour", () => {
  const card = timeCards.find(item => item.id === "potosi");
  assert.match(card.label, /殖民.*開始開採銀礦/);
  assert.ok(card.sourceIds.includes("cambridge-potosi"));
  assert.match(card.explanation, /1570 年代.*輪派勞役/);
});
