import test from "node:test";
import assert from "node:assert/strict";
import { personCards, timeCards } from "../game-cards.js";
import { detectiveCases } from "../game-detective.js";
import {
  advance, canSubmit, caseById, chronological, eventById, isCorrect, moveCard,
  newGame, pairCard, readGame, retryMissed, submit, writeGame,
} from "../game-logic.js";

function memoryStorage() {
  const values = new Map();
  return {
    localStorage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
  };
}

function restored(game) {
  const storage = memoryStorage();
  assert.equal(writeGame(game, storage), true);
  const saved = readGame(storage);
  assert.deepEqual(saved, game);
  return saved;
}

function pair(game, id, index) {
  game.selected = id;
  pairCard(game, index);
  assert.equal(game.selected, null);
}

function solveTime(game) {
  const sorted = chronological(game.time);
  for (const [to, id] of sorted.entries()) moveCard(game, game.time.indexOf(id), to);
}

test("each 20-game rotation visits every region once per half and never repeats neighbours", () => {
  const regions = new Set(detectiveCases.map(item => item.regionId));
  let previous = null;
  for (let cycle = 0; cycle < 2; cycle++) {
    const cases = [];
    for (let i = 0; i < 20; i++) {
      const game = newGame(previous);
      assert.equal(game.deck.length, 19 - i);
      const item = caseById.get(game.caseId);
      assert.ok(item);
      if (previous) assert.notEqual(item.regionId, caseById.get(previous.caseId).regionId);
      cases.push(item);
      previous = restored(game);
    }
    assert.deepEqual(new Set(cases.map(item => item.id)), new Set(caseById.keys()));
    for (const start of [0, 10]) {
      assert.deepEqual(new Set(cases.slice(start, start + 10).map(item => item.regionId)), regions);
    }
  }
});

test("draws use valid, distinct cards and do not reveal either solution, even on an identity shuffle", t => {
  function checkDraw(game) {
    assert.equal(game.time.length, 3);
    assert.equal(new Set(game.time).size, 3);
    assert.ok(game.time.every(id => timeCards.some(card => card.id === id)));
    const original = [...game.time];
    const sorted = chronological(game.time);
    assert.deepEqual(game.time, original);
    assert.notDeepEqual(sorted, original);
    const years = sorted.map(id => eventById.get(id).start);
    assert.ok(years[0] < years[1] && years[1] < years[2]);

    assert.equal(game.names.length, 3);
    assert.equal(new Set(game.names).size, 3);
    assert.ok(game.names.every(id => personCards.some(card => card.id === id)));
    assert.deepEqual([...game.clues].sort(), [...game.names].sort());
    assert.notDeepEqual(game.clues, game.names);
    assert.deepEqual([...game.options].sort(), [0, 1, 2]);
  }
  for (let i = 0; i < 20; i++) checkDraw(newGame());
  t.mock.method(Math, "random", () => 0.999999);
  checkDraw(newGame());
});

test("only complete answers can advance, and marking locks the cards until the next stage", () => {
  const game = newGame();
  game.hint = true;
  advance(game);
  assert.equal(game.stage, 0);
  const original = [...game.time];
  moveCard(game, -1, 0);
  moveCard(game, 0, 3);
  moveCard(game, 1.5, 0);
  assert.deepEqual(game.time, original);
  moveCard(game, 0, 2);
  assert.deepEqual(game.time, [original[1], original[2], original[0]]);
  solveTime(game);
  assert.ok(isCorrect(game));
  submit(game);
  const marked = restored(game);
  moveCard(game, 0, 1);
  submit(game);
  assert.deepEqual(game, marked);
  advance(game);
  assert.equal(game.stage, 1);
  assert.equal(game.hint, false);
  assert.equal(game.marked, false);
  assert.equal(canSubmit(game), false);
  submit(game);
  advance(game);
  assert.equal(game.stage, 1);
  assert.deepEqual(game.first, [true, null, null]);

  game.clues.forEach((id, i) => pair(game, id, i));
  submit(game);
  game.selected = game.clues[0];
  pairCard(game, 1);
  assert.deepEqual(game.pairs, game.clues);
  advance(game);
  assert.equal(game.selected, null);
  assert.equal(game.stage, 2);
  assert.equal(canSubmit(game), false);
  submit(game);
  advance(game);
  assert.equal(game.stage, 2);
  game.choice = caseById.get(game.caseId).answerIndex;
  submit(game);
  advance(game);
  assert.equal(game.stage, 3);
  assert.equal(canSubmit(game), false);
  assert.deepEqual(game.first, [true, true, true]);
  assert.deepEqual(game.mastered, game.first);
  retryMissed(game);
  assert.equal(game.retry, false);
  const next = newGame(restored(game));
  assert.equal(next.caseId, game.deck[0]);
  assert.equal(next.stage, 0);
  assert.deepEqual(next.first, [null, null, null]);
  assert.deepEqual(next.mastered, [false, false, false]);
});

test("reassigning names never duplicates a person, and a partial selection survives reload", () => {
  const game = newGame();
  submit(game);
  advance(game);
  const [a, b, c] = game.clues;
  pair(game, b, 0);
  pair(game, a, 1);
  assert.equal(canSubmit(game), false);
  game.selected = c;
  const saved = restored(game);
  pairCard(saved, 2);
  assert.deepEqual(game.pairs, [b, a, null]);
  assert.equal(canSubmit(saved), true);
  assert.equal(isCorrect(saved), false);
  pair(saved, a, 0);
  assert.deepEqual(saved.pairs, [a, null, c]);
  assert.equal(canSubmit(saved), false);
  pair(saved, b, 1);
  assert.ok(isCorrect(saved));
});

test("retry skips correct stages, keeps correct pairs and never overwrites first-attempt scores", () => {
  let game = newGame();
  for (let stage = 0; stage < 3; stage++) {
    assert.equal(game.stage, stage);
    if (stage === 1) {
      const [a, b, c] = game.clues;
      [a, c, b].forEach((id, i) => pair(game, id, i));
    }
    if (stage === 2) game.choice = caseById.get(game.caseId).answerIndex;
    submit(game);
    game = restored(game);
    advance(game);
  }
  const first = [false, false, true];
  assert.deepEqual(game.first, first);
  retryMissed(game);
  assert.equal(game.retry, true);
  assert.equal(game.stage, 0);
  assert.equal(isCorrect(game), false);
  solveTime(game);
  submit(game);
  advance(game);
  game = restored(game);
  assert.deepEqual(game.pairs, [game.clues[0], null, null]);
  assert.equal(canSubmit(game), false);
  pair(game, game.clues[1], 1);
  pair(game, game.clues[2], 2);
  submit(game);
  advance(game);
  assert.equal(game.stage, 3);
  assert.deepEqual(game.first, first);
  assert.deepEqual(restored(game).mastered, [true, true, true]);
});

test("repeated detective retries clear the selection while keeping the same case and option order", () => {
  let game = newGame();
  solveTime(game);
  submit(game);
  advance(game);
  game.clues.forEach((id, i) => pair(game, id, i));
  submit(game);
  advance(game);
  const { caseId, options } = game;
  const correct = caseById.get(caseId).answerIndex;
  for (let attempt = 0; attempt < 2; attempt++) {
    game.choice = (correct + 1) % 3;
    submit(game);
    advance(game);
    retryMissed(game);
    game = restored(game);
    assert.equal(game.stage, 2);
    assert.equal(game.caseId, caseId);
    assert.deepEqual(game.options, options);
    assert.equal(game.choice, null);
    assert.equal(canSubmit(game), false);
  }
  game.choice = correct;
  submit(game);
  advance(game);
  assert.deepEqual(game.first, [true, true, false]);
  assert.deepEqual(game.mastered, [true, true, true]);
});

test("reloading rejects malformed JSON, unknown IDs, duplicate cards and inconsistent progress", () => {
  const storage = memoryStorage();
  assert.equal(readGame(storage), null);
  assert.equal(readGame({ localStorage: { getItem: () => "{" } }), null);
  const game = newGame();
  const [a, b] = game.names;
  for (const change of [
    { stage: -1 }, { stage: 4 }, { stage: 0.5 }, { caseId: "missing" },
    { deck: [game.caseId] }, { deck: ["missing"] }, { deck: null },
    { time: game.time.slice(1) }, { time: [...game.time.slice(1), "missing"] },
    { time: game.time.map(() => game.time[0]) },
    { names: [a, b, "missing"] }, { clues: [a, b, b] }, { pairs: [a, null, a] },
    { selected: "missing" }, { choice: 3 }, { options: [0, 2, 2] },
    { hint: "yes" }, { retry: true }, { first: [true, null, null] },
    { mastered: [true, true, true] },
    { stage: 1, first: [true, null, null], mastered: [false, false, false] },
    { marked: true, first: [true, null, null], mastered: [true, false, false] },
  ]) {
    writeGame({ ...game, ...change }, storage);
    assert.equal(readGame(storage), null, JSON.stringify(change));
  }
});

test("blocked storage access or exhausted quota leaves the game playable", () => {
  const blocked = { get localStorage() { throw new Error("Access denied"); } };
  const unavailable = {
    localStorage: {
      getItem() { throw new Error("Access denied"); },
      setItem() { throw new Error("Quota exceeded"); },
    },
  };
  const game = newGame();
  for (const storage of [blocked, unavailable]) {
    assert.equal(readGame(storage), null);
    assert.equal(writeGame(game, storage), false);
  }
  assert.equal(game.stage, 0);
  submit(game);
  advance(game);
  assert.equal(game.stage, 1);
});
