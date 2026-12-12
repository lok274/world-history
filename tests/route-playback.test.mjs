import assert from "node:assert/strict";
import test from "node:test";
import { earlyMaps } from "../map-data-early.js";
import { lateMaps } from "../map-data-late.js";
import { buildPlayback, buildRoutePlayback } from "../route-playback.js";

function stop(index, name, action) {
  return { index, place: { name }, action };
}

test("keeps the ship on the unwrapped route over the date line", () => {
  const playback = buildPlayback([[170, 10], [190, 10]], [
    stop(0, "Departure", "departure"), stop(1, "Arrival", "arrival"),
  ], { motionMs: 1000, stopMs: 250 });

  const beforeSeam = playback.frameAt(749);
  const afterSeam = playback.frameAt(751);
  assert.ok(beforeSeam.lon < 180 && afterSeam.lon > 180);
  assert.ok(afterSeam.lon - beforeSeam.lon < 0.1);
  assert.equal(afterSeam.lat, 10);
  assert.equal(afterSeam.stop, null);
  assert.equal(afterSeam.angle, 0);
});

test("holds each nonfinal stop in order and returns the arrival after the trip", () => {
  const departure = stop(0, "Departure", "departure");
  const passing = stop(1, "Passing", "passing");
  const arrival = stop(2, "Arrival", "arrival");
  const playback = buildPlayback([[0, 0], [1, 0], [10, 0]], [departure, passing, arrival], {
    motionMs: 1000, stopMs: 250,
  });

  assert.equal(playback.duration, 1500);
  assert.equal(playback.frameAt(0).stop, departure);
  assert.equal(playback.frameAt(249).stop, departure);
  assert.equal(playback.frameAt(275).lon, 0.25);
  assert.equal(playback.frameAt(275).stop, null);
  assert.equal(playback.frameAt(350).stop, passing);
  assert.equal(playback.frameAt(599).lon, 1);
  assert.equal(playback.frameAt(599).stop, passing);
  assert.equal(playback.frameAt(600).stop, null);
  assert.equal(playback.frameAt(1499).finished, false);
  for (const elapsed of [1500, 2000]) {
    const frame = playback.frameAt(elapsed);
    assert.equal(frame.lon, 10);
    assert.equal(frame.lat, 0);
    assert.equal(frame.stop, arrival);
    assert.equal(frame.finished, true);
  }
});

test("repeated vertices still get separate holds and preserve the screen heading", () => {
  const departure = stop(0, "Departure", "departure");
  const passing = stop(1, "Passing", "passing");
  const arrival = stop(3, "Arrival", "arrival");
  const playback = buildPlayback([[10, 20], [10, 20], [10, 30], [10, 30]], [
    departure, passing, arrival,
  ], { motionMs: 1000, stopMs: 250 });

  assert.equal(playback.duration, 1500);
  assert.equal(playback.frameAt(249).stop, departure);
  assert.equal(playback.frameAt(250).stop, passing);
  assert.equal(playback.frameAt(499).lat, 20);
  assert.equal(playback.frameAt(750).lat, 22.5);
  assert.equal(playback.frameAt(750).angle, -Math.PI / 2);
  assert.equal(playback.frameAt(1500).angle, -Math.PI / 2);
  assert.equal(playback.frameAt(1500).stop, arrival);
});

test("an entirely stationary route has hold time without dividing by zero", () => {
  const departure = stop(0, "Departure", "departure");
  const arrival = stop(1, "Arrival", "arrival");
  const playback = buildPlayback([[121, 14], [121, 14]], [departure, arrival], {
    motionMs: 1000, stopMs: 250,
  });

  assert.equal(playback.duration, 250);
  assert.deepEqual(playback.frameAt(249), {
    lon: 121, lat: 14, angle: 0, stop: departure, finished: false,
  });
  assert.deepEqual(playback.frameAt(250), {
    lon: 121, lat: 14, angle: 0, stop: arrival, finished: true,
  });
});

function fixtureLongitude(eventId, routeIndex, lon) {
  // Pacific routes use a longitude range consistent with their documented direction.
  if (eventId === "manila-galleons" && routeIndex === 0) return lon < 0 ? lon + 360 : lon;
  if (eventId === "manila-galleons" || eventId === "tupaia") return lon > 0 ? lon - 360 : lon;
  return lon;
}

test("every published route plays its named places in order and reaches its destination", () => {
  const mapEntries = Object.entries({ ...earlyMaps, ...lateMaps }).filter(([, map]) => map.routes.length);
  assert.equal(mapEntries.length, 10);
  assert.equal(mapEntries.reduce((count, [, map]) => count + map.routes.length, 0), 13);
  const validActions = new Set(["departure", "passing", "supplies", "arrival"]);

  for (const [eventId, map] of mapEntries) {
    const places = new Map(map.places.map(place => [place.id, place]));
    for (const [routeIndex, route] of map.routes.entries()) {
      const label = `${eventId} – ${route.name}`;
      const namedPoints = route.points.filter(point => typeof point === "string");
      const cues = route.playbackStops;
      assert.ok(Array.isArray(cues), label);
      assert.deepEqual(cues.map(cue => cue.placeId), namedPoints, label);
      assert.deepEqual([cues[0].placeId, cues[0].action], [route.points[0], "departure"], label);
      assert.deepEqual([cues.at(-1).placeId, cues.at(-1).action], [route.points.at(-1), "arrival"], label);
      for (const { placeId, action, description } of cues) {
        assert.ok(places.has(placeId), `${label}: ${placeId}`);
        assert.ok(validActions.has(action), label);
        assert.ok(typeof description === "string" && description.trim(), label);
      }

      const line = route.points.map(point => {
        const { lon, lat } = places.get(point) ?? { lon: point[0], lat: point[1] };
        return [fixtureLongitude(eventId, routeIndex, lon), lat];
      });
      assert.ok(line.every(([lon], index) => !index || Math.abs(lon - line[index - 1][0]) <= 180), label);

      const playback = buildRoutePlayback(route, places, line);
      assert.ok(Number.isFinite(playback?.duration) && playback.duration > 0, label);
      const seen = new Map();
      for (let elapsed = 0; elapsed < playback.duration; elapsed += 250) {
        const frame = playback.frameAt(elapsed);
        if (frame.stop) seen.set(frame.stop.index, frame);
      }
      const arrival = playback.frameAt(playback.duration);
      assert.equal(arrival.finished, true, label);
      assert.deepEqual([arrival.lon, arrival.lat], line.at(-1), label);
      seen.set(arrival.stop.index, arrival);
      const observed = [...seen.values()].map(({ lon, lat, stop: cue }) => {
        assert.deepEqual([lon, lat], line[cue.index], label);
        return { placeId: cue.place.id, action: cue.action, description: cue.place.description };
      });
      assert.deepEqual(observed, cues, label);
    }
  }
});
