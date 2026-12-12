import test from "node:test";
import assert from "node:assert/strict";
import { detectiveCases } from "../game-detective.js";
import { regionalHistories } from "../regional-history-data.js";
import { sourceReviews } from "../source-reviews.js";

test("detective cases cover two distinct milestones in each of the ten regions", () => {
  assert.equal(detectiveCases.length, 20);
  assert.equal(detectiveCases[0].id, "china-xia");
  assert.equal(new Set(detectiveCases.map(item => item.id)).size, 20);
  for (const region of regionalHistories) {
    const cases = detectiveCases.filter(item => item.regionId === region.id);
    assert.equal(cases.length, 2, region.id);
  }
});

test("each case has a clue, one question, three choices, a hint and an explanation", () => {
  const counts = [0, 0, 0];
  for (const item of detectiveCases) {
    for (const key of ["id", "regionId", "evidence", "prompt", "hint", "explanation"]) {
      assert.ok(typeof item[key] === "string" && item[key].trim(), item.id + ": " + key);
    }
    assert.ok(item.prompt.endsWith("？"), item.id);
    assert.ok(Array.isArray(item.options));
    assert.equal(item.options.length, 3, item.id);
    assert.ok(item.options.every(choice => typeof choice === "string" && choice.trim()), item.id);
    assert.equal(new Set(item.options.map(choice => choice.trim())).size, 3, item.id);
    assert.ok(Number.isInteger(item.answerIndex) && item.answerIndex >= 0 && item.answerIndex < 3, item.id);
    const answer = item.options[item.answerIndex];
    assert.ok(!item.evidence.includes(answer) && !item.hint.includes(answer), item.id + ": answer given away");
    counts[item.answerIndex]++;
  }
  assert.deepEqual(counts.sort(), [6, 7, 7]);
});

test("each citation is checked and belongs to the linked regional milestone", () => {
  const reviews = new Map(sourceReviews.map(review => [review.url, review.status]));
  for (const item of detectiveCases) {
    const region = regionalHistories.find(region => region.id === item.regionId);
    assert.ok(region, item.regionId);
    const milestone = region.tracks.flatMap(track => track.milestones).find(m => m.id === item.id);
    assert.ok(milestone, item.id);
    assert.ok(Array.isArray(item.sourceIds) && item.sourceIds.length > 0, item.id);
    assert.equal(new Set(item.sourceIds).size, item.sourceIds.length, item.id);
    for (const sourceId of item.sourceIds) {
      assert.ok(milestone.sources.includes(sourceId), item.id + ": " + sourceId);
      const source = region.sources.find(source => source.id === sourceId);
      assert.ok(source, sourceId);
      assert.equal(reviews.get(source.url), "checked", source.url);
    }
  }
});
