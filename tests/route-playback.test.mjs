import assert from "node:assert/strict";
import test from "node:test";
import { buildPlayback } from "../route-playback.js";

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
