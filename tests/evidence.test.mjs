import test from "node:test";
import assert from "node:assert/strict";
import { events } from "../events.js";
import { earlyMaps } from "../map-data-early.js";
import { lateMaps } from "../map-data-late.js";

const maps = { ...earlyMaps, ...lateMaps };
const sourceKinds = new Set(["primary", "research", "reference"]);

function checkSources(sources, subject) {
  const ids = new Set();
  for (const source of sources) {
    assert.ok(source.id, `${subject}: source needs an ID`);
    assert.ok(!ids.has(source.id), `${subject}: duplicate source ${source.id}`);
    assert.ok(source.label, `${subject}: source ${source.id} needs a label`);
    assert.ok(source.url.startsWith("https://"), `${subject}: source ${source.id} needs an HTTPS URL`);
    assert.ok(sourceKinds.has(source.kind), `${subject}: source ${source.id} needs a kind`);
    ids.add(source.id);
  }
  return ids;
}

function checkEvidence(claims, text, sourceIds, subject) {
  assert.ok(Array.isArray(claims) && claims.length, `${subject}: evidence is missing`);
  for (const claim of claims) {
    assert.ok(claim.excerpt?.trim(), `${subject}: claim excerpt is missing`);
    assert.ok(text.includes(claim.excerpt), `${subject}: excerpt is absent from displayed text`);
    assert.ok(claim.note?.trim(), `${subject}: evidence note is missing`);
    assert.ok(claim.sourceIds?.length, `${subject}: source references are missing`);
    for (const id of claim.sourceIds) {
      assert.ok(sourceIds.has(id), `${subject}: unknown source ${id}`);
    }
  }
}

test("every event has traceable evidence and a source-based question", () => {
  assert.equal(events.length, 16);
  for (const event of events) {
    assert.ok(maps[event.id], `${event.id}: map is missing`);
    const sources = checkSources(event.sources, event.id);
    assert.ok(event.leadQuestion?.trim(), event.id + ": missing lead question");
    for (const field of ["date", "summary", "background", "what", "why"]) {
      checkEvidence(event.evidence?.[field], event[field], sources, `${event.id}.${field}`);
    }
    const question = event.question;
    assert.ok(question?.prompt?.trim(), `${event.id}: question is missing`);
    assert.equal(question.options?.length, 3, `${event.id}: question needs three options`);
    assert.ok(question.options.every(option => option.trim()), `${event.id}: empty answer option`);
    assert.ok(Number.isInteger(question.answerIndex) && question.answerIndex >= 0 && question.answerIndex < 3,
      `${event.id}: invalid correct answer`);
    assert.ok(question.explanation?.trim(), `${event.id}: answer explanation is missing`);
    assert.ok(question.sourceIds?.length, `${event.id}: question sources are missing`);
    for (const id of question.sourceIds) {
      assert.ok(sources.has(id), `${event.id}: question cites unknown source ${id}`);
    }
  }
});

test("every mapped place, route, and playback stop has traceable evidence", () => {
  assert.equal(Object.keys(maps).length, 16);
  let places = 0;
  let routes = 0;
  let stops = 0;
  for (const [eventId, map] of Object.entries(maps)) {
    assert.ok(events.some(event => event.id === eventId), `${eventId}: map has no event`);
    const sources = checkSources(map.sources, `${eventId}.map`);
    for (const place of map.places) {
      checkEvidence(place.evidence, place.description, sources, `${eventId}.${place.id}`);
      places += 1;
    }
    for (const route of map.routes) {
      checkEvidence(route.evidence, route.description, sources, `${eventId}.${route.name}`);
      routes += 1;
      for (const stop of route.playbackStops ?? []) {
        checkEvidence(stop.evidence, stop.description, sources, `${eventId}.${route.name}.${stop.placeId}`);
        stops += 1;
      }
    }
  }
  assert.ok(places >= 57);
  assert.ok(routes >= 13);
  assert.ok(stops >= 35);
});
