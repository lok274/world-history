import assert from "node:assert/strict";
import test from "node:test";
import { earlyMaps } from "../map-data-early.js";
import { lateMaps } from "../map-data-late.js";
import {
  buildPlayback, buildRoutePlayback, firstCrossedStop, getAdjacentStops, playbackElapsed, playbackStart,
} from "../route-playback.js";

function stop(index, name, action) {
  return { index, place: { name }, action };
}

test("a late frame crossing several stops selects the first new stop only", () => {
  const playback = buildPlayback([[0, 0], [5, 0], [10, 0], [15, 0]], [
    stop(0, "Departure", "departure"),
    stop(1, "First stop", "passing"),
    stop(2, "Supply stop", "supplies"),
    stop(3, "Arrival", "arrival"),
  ], { motionMs: 3000, stopMs: 250 });
  const [departure, first, supplies, arrival] = playback.stops;

  assert.equal(firstCrossedStop(playback.stops, departure.time, arrival.time), first);
  assert.equal(firstCrossedStop(playback.stops, first.time, arrival.time), supplies);
  assert.equal(firstCrossedStop(playback.stops, first.time + 100, arrival.time), supplies);
  assert.equal(playback.frameAt(first.resumeTime - 1).stop, first.stop);
  assert.equal(playback.frameAt(first.resumeTime).stop, null);
  assert.ok(playback.frameAt(first.resumeTime + 1).lon > 5);
  assert.equal(firstCrossedStop(playback.stops, first.resumeTime, arrival.time), supplies);
  assert.equal(firstCrossedStop(playback.stops, supplies.time, arrival.time), arrival);
  assert.equal(playback.frameAt(arrival.time).finished, true);
});

test("a seek's current stop or a stop outside the forward interval is not crossed", () => {
  const stops = [0, 500, 1200, 2400].map(time => ({ time }));

  assert.equal(firstCrossedStop(stops, 500, 1199), undefined);
  assert.equal(firstCrossedStop(stops, 500, 1200), stops[2]);
  assert.equal(firstCrossedStop(stops, 500, 500), undefined);
  assert.equal(firstCrossedStop(stops, 1200, 500), undefined);
  assert.equal(firstCrossedStop(stops, 2400, 3000), undefined);
  assert.equal(firstCrossedStop([], 0, 1000), undefined);
});

test("previous and next select adjacent cues while stopped and bracket the position in transit", () => {
  const playback = buildPlayback([[0, 0], [5, 0], [10, 0]], [
    stop(0, "Departure", "departure"), stop(1, "Passing", "passing"), stop(2, "Arrival", "arrival"),
  ], { motionMs: 1000, stopMs: 250 });
  const [departure, passing, arrival] = playback.stops;

  const unstarted = getAdjacentStops(playback.stops, 0);
  assert.equal(unstarted.previous, undefined);
  assert.equal(unstarted.next, passing);
  const transit = getAdjacentStops(playback.stops, 400);
  assert.equal(transit.previous, departure);
  assert.equal(transit.next, passing);

  const dwell = passing.time + 100;
  const stopped = getAdjacentStops(playback.stops, dwell, playback.frameAt(dwell).stop);
  assert.equal(stopped.previous, departure);
  assert.equal(stopped.next, arrival);
  const unknownStop = getAdjacentStops(playback.stops, passing.time, { ...passing.stop });
  assert.equal(unknownStop.previous, departure);
  assert.equal(unknownStop.next, arrival);

  for (const currentStop of [null, arrival.stop]) {
    const finished = getAdjacentStops(playback.stops, playback.duration, currentStop);
    assert.equal(finished.previous, passing);
    assert.equal(finished.next, undefined);
  }
});

test("each playback speed reaches the same destination at its own finish time", () => {
  const arrival = stop(1, "Arrival", "arrival");
  const playback = buildPlayback([[0, 0], [10, 0]], [stop(0, "Departure", "departure"), arrival]);
  const timestamp = 5000;

  for (const rate of [0.5, 1, 2]) {
    const startedAt = playbackStart(timestamp, 0, rate);
    const finish = timestamp + playback.duration / rate;
    assert.equal(playbackElapsed(timestamp - 1, startedAt, rate), 0);
    assert.equal(playback.frameAt(playbackElapsed(finish - 1, startedAt, rate)).finished, false);
    assert.equal(playback.frameAt(playbackElapsed(finish, startedAt, rate)).stop, arrival);
  }
});

test("changing speed in either direction preserves elapsed time at the change", () => {
  const change = 4500;
  for (const [before, after] of [[0.5, 2], [2, 0.5]]) {
    const startedAt = playbackStart(4000, 1200, before);
    const elapsedAtChange = playbackElapsed(change, startedAt, before);
    const adjustedStart = playbackStart(change, elapsedAtChange, after);
    assert.equal(playbackElapsed(change, adjustedStart, after), elapsedAtChange);
    assert.equal(playbackElapsed(change + 200, adjustedStart, after), elapsedAtChange + 200 * after);
  }
});

test("resume continues from an exact stop at the selected speed", () => {
  const passing = stop(1, "Passing", "passing");
  const playback = buildPlayback([[0, 0], [5, 0], [10, 0]], [
    stop(0, "Departure", "departure"), passing, stop(2, "Arrival", "arrival"),
  ], { motionMs: 1000, stopMs: 250 });
  const now = 24000;
  const startedAt = playbackStart(now, playback.stops[1].time, 2);
  assert.equal(playback.frameAt(playbackElapsed(now, startedAt, 2)).stop, passing);
  assert.equal(playback.frameAt(playbackElapsed(now + 124, startedAt, 2)).stop, passing);
  assert.equal(playback.frameAt(playbackElapsed(now + 125, startedAt, 2)).stop, null);
});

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
  assert.deepEqual(playback.stops, [
    { time: 0, resumeTime: 250, stop: departure },
    { time: 350, resumeTime: 600, stop: passing },
    { time: 1500, resumeTime: 1500, stop: arrival },
  ]);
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

test("seeks backward to exact stops across the date line after reaching the destination", () => {
  const departure = stop(0, "Departure", "departure");
  const passing = stop(1, "Passing", "passing");
  const arrival = stop(2, "Arrival", "arrival");
  const playback = buildPlayback([[172, 13], [181.5, 14], [199, 19]], [departure, passing, arrival]);
  const [first, middle, last] = playback.stops;
  assert.equal(first.time, 0);
  assert.ok(middle.time > first.time && middle.time < last.time);
  assert.equal(last.time, playback.duration);

  for (const { time, stop: selected } of [last, middle, first]) {
    const frame = playback.frameAt(time);
    assert.equal(frame.stop, selected);
    assert.equal(frame.finished, selected === arrival);
  }
  const waypoint = playback.frameAt(middle.time);
  assert.equal(waypoint.lon, 181.5);
  assert.equal(waypoint.lat, 14);
});

test("reports simultaneous stop times when zero-hold cues share a position", () => {
  const departure = stop(0, "Departure", "departure");
  const passing = stop(1, "Passing", "passing");
  const arrival = stop(2, "Arrival", "arrival");
  const playback = buildPlayback([[0, 0], [0, 0], [10, 0]], [departure, passing, arrival], {
    motionMs: 1000, stopMs: 0,
  });
  assert.deepEqual(playback.stops, [
    { time: 0, resumeTime: 0, stop: departure },
    { time: 0, resumeTime: 0, stop: passing },
    { time: 1000, resumeTime: 1000, stop: arrival },
  ]);
  assert.equal(playback.frameAt(0).stop, null);
  assert.equal(playback.frameAt(1000).stop, arrival);
  assert.equal(getAdjacentStops(playback.stops, 0).next, playback.stops[2]);
  assert.equal(getAdjacentStops(playback.stops, 0, passing).previous, playback.stops[0]);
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
      assert.equal(playback.stops[0].time, 0, label);
      assert.equal(playback.stops.at(-1).time, playback.duration, label);
      const observed = playback.stops.map(({ time, resumeTime, stop: cue }, index) => {
        assert.ok(index === 0 || time > playback.stops[index - 1].time, label);
        const frame = playback.frameAt(time);
        assert.equal(frame.stop, cue, label);
        assert.equal(frame.finished, index === playback.stops.length - 1, label);
        assert.deepEqual([frame.lon, frame.lat], line[cue.index], label);
        const adjacent = getAdjacentStops(playback.stops, time, cue);
        assert.equal(adjacent.previous, playback.stops[index - 1], label);
        assert.equal(adjacent.next, playback.stops[index + 1], label);
        if (frame.finished) {
          assert.equal(resumeTime, playback.duration, label);
        } else {
          assert.ok(resumeTime > time && resumeTime < playback.stops[index + 1].time, label);
          assert.equal(playback.frameAt(resumeTime).stop, null, label);
        }
        const observedCue = { placeId: cue.place.id, action: cue.action, description: cue.place.description };
        if (cue.evidence) observedCue.evidence = cue.evidence;
        return observedCue;
      });
      assert.deepEqual(observed, cues, label);
    }
  }
});
