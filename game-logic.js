import { events } from "./events.js?v=review-1";
import { timeCards, personCards } from "./game-cards.js?v=play-1";
import { detectiveCases } from "./game-detective.js?v=play-1";

export const eventById = new Map(events.map(event => [event.id, event]));
export const caseById = new Map(detectiveCases.map(item => [item.id, item]));
const timeIds = timeCards.map(card => card.id);
const personIds = personCards.map(card => card.id);
const regions = [...new Set(detectiveCases.map(item => item.regionId))];
const saveKey = "world-history:explorer-v1";

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Deal one case per region before drawing the second case from any region.
function dealCases(lastRegion) {
  const byRegion = new Map(regions.map(region => [
    region, shuffle(detectiveCases.filter(item => item.regionId === region)),
  ]));
  const deck = [];
  for (let pass = 0; pass < 2; pass++) {
    const order = shuffle(regions);
    if (order[0] === lastRegion) order.push(order.shift());
    for (const region of order) deck.push(byRegion.get(region)[pass].id);
    lastRegion = order.at(-1);
  }
  return deck;
}

export function chronological(ids) {
  return [...ids].sort((a, b) => eventById.get(a).start - eventById.get(b).start);
}

function scrambled(ids) {
  const order = shuffle(ids);
  if (order.every((id, i) => id === ids[i])) order.push(order.shift());
  return order;
}

export function newGame(previous = null) {
  const deck = previous?.deck.length ? [...previous.deck] : dealCases(caseById.get(previous?.caseId)?.regionId);
  const names = shuffle(personIds).slice(0, 3);
  return {
    caseId: deck.shift(), deck,
    time: scrambled(chronological(shuffle(timeIds).slice(0, 3))),
    names, clues: scrambled(names), pairs: [null, null, null], selected: null,
    options: shuffle([0, 1, 2]), choice: null,
    stage: 0, marked: false, hint: false, retry: false,
    first: [null, null, null], mastered: [false, false, false],
  };
}

export function moveCard(game, from, to) {
  if (game.stage !== 0 || game.marked || ![from, to].every(i => Number.isInteger(i) && i >= 0 && i < 3)) return;
  game.time.splice(to, 0, game.time.splice(from, 1)[0]);
}

export function pairCard(game, index) {
  if (game.stage !== 1 || game.marked || !game.selected || !game.clues[index]) return;
  const old = game.pairs.indexOf(game.selected);
  if (old >= 0) game.pairs[old] = null;
  game.pairs[index] = game.selected;
  game.selected = null;
}

export function canSubmit(game) {
  return !game.marked && (game.stage === 0 ||
    (game.stage === 1 && !game.pairs.includes(null)) ||
    (game.stage === 2 && game.choice !== null));
}

export function isCorrect(game) {
  if (game.stage === 0) return chronological(game.time).every((id, i) => id === game.time[i]);
  if (game.stage === 1) return game.clues.every((id, i) => id === game.pairs[i]);
  return game.choice === caseById.get(game.caseId).answerIndex;
}

export function submit(game) {
  if (!canSubmit(game)) return;
  const correct = isCorrect(game);
  game.first[game.stage] ??= correct;
  game.mastered[game.stage] = correct;
  game.marked = true;
}

function enterStage(game, start) {
  game.stage = start;
  game.hint = false;
  game.marked = false;
  game.selected = null;
  if (!game.retry) return;
  while (game.stage < 3 && game.mastered[game.stage]) game.stage++;
  if (game.stage === 0) game.time = scrambled(chronological(game.time));
  if (game.stage === 1) game.pairs = game.pairs.map((id, i) => id === game.clues[i] ? id : null);
  if (game.stage === 2) game.choice = null;
}

export function advance(game) {
  if (game.marked && game.stage < 3) enterStage(game, game.stage + 1);
}

export function retryMissed(game) {
  if (game.stage !== 3 || game.mastered.every(Boolean)) return;
  game.retry = true;
  enterStage(game, 0);
}

function triple(values, valid) {
  return Array.isArray(values) && values.length === 3 && values.every(valid);
}

function distinct(values) {
  return new Set(values).size === values.length;
}

function validSave(g) {
  const flag = value => typeof value === "boolean";
  return g && Number.isInteger(g.stage) && g.stage >= 0 && g.stage <= 3
    && [g.hint, g.retry, g.marked].every(flag)
    && triple(g.time, id => timeIds.includes(id)) && distinct(g.time)
    && triple(g.names, id => personIds.includes(id)) && distinct(g.names)
    && triple(g.clues, id => g.names.includes(id)) && distinct(g.clues)
    && triple(g.pairs, id => id === null || g.names.includes(id)) && distinct(g.pairs.filter(Boolean))
    && (g.selected === null || g.names.includes(g.selected))
    && triple(g.options, i => [0, 1, 2].includes(i)) && distinct(g.options)
    && (g.choice === null || g.options.includes(g.choice))
    && caseById.has(g.caseId) && Array.isArray(g.deck) && g.deck.every(id => caseById.has(id))
    && distinct([g.caseId, ...g.deck])
    && triple(g.first, result => result === null || flag(result)) && triple(g.mastered, flag)
    && g.first.every((result, i) => (result !== null) === (g.retry || i < g.stage || (i === g.stage && g.marked)))
    && g.first.every((result, i) => g.retry ? !result || g.mastered[i] : g.mastered[i] === (result === true))
    && (g.stage < 2 || !g.pairs.includes(null))
    && (g.stage < 3 || g.choice !== null)
    && (!g.marked || (g.stage < 3 && canSubmit({ ...g, marked: false }) && isCorrect(g) === g.mastered[g.stage]));
}

export function readGame(storage = globalThis) {
  try {
    const game = JSON.parse(storage.localStorage.getItem(saveKey));
    return validSave(game) ? game : null;
  } catch {
    return null;
  }
}

export function writeGame(game, storage = globalThis) {
  try {
    storage.localStorage.setItem(saveKey, JSON.stringify(game));
    return true;
  } catch {
    return false;
  }
}
