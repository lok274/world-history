import test from "node:test";
import assert from "node:assert/strict";
import { readings, findReadings } from "../depth-data.js";
import { eventDepth } from "../depth-events.js";
import { personDepth } from "../depth-people.js";
import { asiaDepth } from "../depth-asia.js";
import { americasDepth } from "../depth-americas.js";
import { europeDepth } from "../depth-europe.js";
import { events } from "../events.js";
import { figures } from "../figures.js";
import { regionalHistories } from "../regional-history-data.js";
import { connections, nodes } from "../connections-model.js";
import { sourceReviews } from "../source-reviews.js";

const milestones = regionalHistories.flatMap(region => region.tracks.flatMap(track => track.milestones));
const blocks = [eventDepth, personDepth, asiaDepth, americasDepth, europeDepth];
const urls = new Set(sourceReviews.filter(item => item.status === "checked").map(item => item.url));

test("each article has its own reading, including regional articles outside the diagram", () => {
  const ids = [...events.map(event => event.id), ...figures.map(figure => "person-" + figure.id),
    ...milestones.map(item => item.id)];
  assert.equal(ids.length, 179);
  assert.deepEqual(blocks.flatMap(data => Object.keys(data)).sort(), ids.sort());
  assert.equal(readings.size, ids.length);
  assert.equal(new Set([...readings.values()].map(item => item.question)).size, ids.length);
  assert.equal(new Set([...readings.values()].flatMap(item => item.paragraphs)).size, ids.length * 3);
});

test("each reading contains a question, three specific paragraphs and traceable checked sources", () => {
  for (const [id, reading] of readings) {
    assert.ok(reading.question.endsWith("？"), id);
    assert.equal(reading.paragraphs.length, 3, id);
    assert.ok(reading.paragraphs.join("").length >= 150, id);
    for (const part of reading.paragraphs) assert.ok(part.trim().length >= 25, id);
    assert.ok(reading.sources.length, id);
    const allowed = new Set(nodes.get(id).sources.map(item => item.url));
    for (const item of reading.sources) {
      assert.ok(item && allowed.has(item.url) && urls.has(item.url), id);
    }
  }
});

test("article fragment links keep their region and person namespaces", () => {
  for (const [id, reading] of readings) {
    const url = new URL(reading.href, "https://example.org/world-history/");
    assert.equal(url.hash, "#read-" + id);
    assert.equal(reading.href.replace("#read-", "#"), nodes.get(id).href);
    const region = regionalHistories.find(r => r.tracks.some(t => t.milestones.some(m => m.id === id)));
    assert.equal(url.searchParams.get("region"), region?.id ?? null);
  }
  for (const edge of connections) {
    assert.ok(readings.get(edge.from)?.href);
    assert.ok(readings.get(edge.to)?.href);
  }
});

test("directory finds text inside a reading, supports combined terms and respects filters", () => {
  assert.equal(findReadings("  ").length, readings.size);
  assert.equal(findReadings("", "人物故事").length, figures.length);
  assert.equal(findReadings("", "時間線").length, events.length);
  for (const region of regionalHistories) {
    assert.equal(findReadings("", region.title).length, region.tracks.flatMap(t => t.milestones).length);
  }
  assert.deepEqual(findReadings("  婦好  骨簪 ", "人物故事").map(item => item.id), ["person-fu-hao"]);
  assert.equal(findReadings("骨簪", "時間線").length, 0);
  assert.ok(findReadings("勞工 工資", "歐洲歷史").some(item => item.id === "europe-black-death"));
  assert.equal(findReadings("不存在的歷史搜尋字串").length, 0);
});
