const radiansPerDegree = Math.PI / 180;

export function playbackElapsed(timestamp, startedAt, rate) {
  return Math.max(0, (timestamp - startedAt) * rate);
}

export function playbackStart(timestamp, elapsed, rate) {
  return timestamp - elapsed / rate;
}

export function firstCrossedStop(stops, previousElapsed, nextElapsed) {
  return stops.find(({ time }) => previousElapsed < time && time <= nextElapsed);
}

export function getAdjacentStops(stops, elapsed, currentStop = null) {
  const index = currentStop ? stops.findIndex(({ stop }) => stop === currentStop) : -1;
  if (index !== -1) {
    return { previous: stops[index - 1], next: stops[index + 1] };
  }
  return {
    previous: stops.findLast(({ time }) => time < elapsed),
    next: stops.find(({ time }) => time > elapsed),
  };
}

export function buildRoutePlayback(route, places, line) {
  if (!route.playbackStops?.length) return null;
  const stops = route.playbackStops.map(({ placeId, action, description, evidence }) => {
    const stop = {
      index: route.points.indexOf(placeId),
      place: { ...places.get(placeId), description },
      action,
    };
    if (evidence) stop.evidence = evidence;
    return stop;
  });
  return buildPlayback(line, stops, { stopMs: 3200 });
}

export function buildPlayback(line, stops, { motionMs = 18000, stopMs = 2250 } = {}) {
  const legs = line.slice(1).map(([endLon, endLat], index) => {
    const [startLon, startLat] = line[index];
    const east = endLon - startLon;
    const north = endLat - startLat;
    const midpoint = (startLat + endLat) / 2 * radiansPerDegree;
    return {
      distance: Math.hypot(east * Math.cos(midpoint), north),
      angle: Math.atan2(-north, east) || 0,
    };
  });
  const totalDistance = legs.reduce((sum, leg) => sum + leg.distance, 0);
  let angle = legs.find(leg => leg.distance > 0)?.angle ?? 0;
  let distanceTravelled = 0;
  let holdTime = 0;
  let stopIndex = 0;
  const intervals = [];
  const stopTimes = [];
  const currentTime = () => holdTime + (totalDistance ? motionMs * (distanceTravelled / totalDistance) : 0);

  for (let index = 0; index < line.length; index += 1) {
    const position = line[index];
    const leg = legs[index];
    if (leg?.distance) angle = leg.angle;

    while (stopIndex < stops.length - 1 && stops[stopIndex].index === index) {
      const start = currentTime();
      const stop = stops[stopIndex];
      holdTime += stopMs;
      const resumeTime = currentTime();
      stopTimes.push({ time: start, resumeTime, stop });
      stopIndex += 1;
      if (stopMs > 0) {
        intervals.push({ start, end: resumeTime, from: position, to: position, angle, stop });
      }
    }

    if (leg?.distance) {
      const start = currentTime();
      distanceTravelled += leg.distance;
      if (motionMs > 0) {
        intervals.push({
          start, end: currentTime(), from: position, to: line[index + 1], angle, stop: null,
        });
      }
    }
  }

  const [finalLon, finalLat] = line.at(-1);
  const finalStop = stops.at(-1);
  const duration = currentTime();
  stopTimes.push({ time: duration, resumeTime: duration, stop: finalStop });
  return {
    duration,
    stops: stopTimes,
    frameAt(elapsed) {
      const time = Math.max(0, elapsed);
      const interval = intervals.find(step => time < step.end);
      if (!interval) {
        return { lon: finalLon, lat: finalLat, angle, stop: finalStop, finished: true };
      }
      const { start, end, from, to, angle: heading, stop } = interval;
      const progress = (time - start) / (end - start);
      return {
        lon: from[0] + (to[0] - from[0]) * progress,
        lat: from[1] + (to[1] - from[1]) * progress,
        angle: heading,
        stop,
        finished: false,
      };
    },
  };
}
