import { land } from "./assets/world-land.js";
import { earlyMaps } from "./map-data-early.js?v=all-routes";
import { lateMaps } from "./map-data-late.js?v=all-routes";
import { buildRoutePlayback, firstCrossedStop, getAdjacentStops, playbackElapsed, playbackStart } from "./route-playback.js?v=route-stop-nav";

const eventMaps = { ...earlyMaps, ...lateMaps };
const routeColors = { sea: "#17736c", land: "#a04b31", mixed: "#68538d" };
const stopActions = { passing: "途經", supplies: "補給", arrival: "抵達" };
const range = (value, min, max) => Math.max(min, Math.min(max, value));
let preferredPlaybackRate = 1;
let preferredStepMode = false;

function longitudeNear(lon, reference) {
  return lon + 360 * Math.round((reference - lon) / 360);
}

function boundsOf(points) {
  const lons = points.map(([lon]) => lon);
  const lats = points.map(([, lat]) => lat);
  return {
    west: Math.min(...lons), east: Math.max(...lons),
    south: Math.min(...lats), north: Math.max(...lats),
  };
}

function eventBounds(points) {
  const sorted = points.map(([lon]) => (lon + 360) % 360).sort((a, b) => a - b);
  let start = sorted[0];
  let largestGap = -1;
  for (let i = 0; i < sorted.length; i += 1) {
    const next = i + 1 < sorted.length ? sorted[i + 1] : sorted[0] + 360;
    if (next - sorted[i] > largestGap) {
      largestGap = next - sorted[i];
      start = next;
    }
  }
  const center = start + (360 - largestGap) / 2;
  return boundsOf(points.map(([lon, lat]) => [longitudeNear(lon, center), lat]));
}

function routeLine(points) {
  let previousLon = points[0][0];
  return points.map(([lon, lat]) => {
    previousLon = longitudeNear(lon, previousLon);
    return [previousLon, lat];
  });
}

const landShapes = land.map(rings => ({ rings, bounds: boundsOf(rings[0]) }));

function button(label, className) {
  const element = document.createElement("button");
  element.type = "button";
  element.className = className;
  element.textContent = label;
  element.setAttribute("aria-pressed", "false");
  return element;
}

export function makeEventMap(id, disclosure) {
  const data = eventMaps[id];
  if (!data) return null;
  const panel = document.querySelector("#map-template").content.firstElementChild.cloneNode(true);
  const stage = panel.querySelector(".map-stage");
  const canvas = stage.querySelector("canvas");
  const context = canvas.getContext("2d");
  const markers = stage.querySelector(".map-markers");
  const placesList = panel.querySelector(".map-places");
  const routeList = panel.querySelector(".map-routes");
  const routeGroup = panel.querySelector(".map-route-options");
  const playbackPanel = panel.querySelector(".map-playback");
  const playButton = panel.querySelector(".map-play");
  const rateSelect = panel.querySelector(".map-playback-rate");
  const stepMode = panel.querySelector(".map-step-mode");
  const stopNavigation = panel.querySelector(".map-stop-navigation");
  const previousStopButton = stopNavigation.querySelector(".map-previous-stop");
  const nextStopButton = stopNavigation.querySelector(".map-next-stop");
  const progress = panel.querySelector(".map-progress-input");
  const progressValue = panel.querySelector(".map-progress-value");
  const stopList = panel.querySelector(".map-stop-list");
  const readout = panel.querySelector(".map-voyage-readout");
  const traveller = panel.querySelector(".map-route-marker");
  const zoomIn = panel.querySelector(".map-zoom-in");
  const zoomOut = panel.querySelector(".map-zoom-out");
  const resetView = panel.querySelector(".map-reset");
  const description = panel.querySelector(".map-description");
  const sources = panel.querySelector(".map-sources ul");
  const places = new Map(data.places.map(place => [place.id, place]));
  const routes = data.routes.map(route => {
    const points = route.points.map(point => {
      if (Array.isArray(point)) return point;
      const place = places.get(point);
      return [place.lon, place.lat];
    });
    const line = routeLine(points);
    const playback = buildRoutePlayback(route, places, line);
    return { ...route, points, line, bounds: boundsOf(line), playback };
  });
  const coordinates = [...data.places.map(({ lon, lat }) => [lon, lat]), ...routes.flatMap(route => route.points)];
  const extent = eventBounds(coordinates);
  const home = { lon: (extent.west + extent.east) / 2, lat: (extent.south + extent.north) / 2 };
  const view = { ...home, zoom: 1 };
  const longitudeScale = Math.max(0.45, Math.cos(home.lat * Math.PI / 180));
  let width = 0;
  let height = 0;
  let scale = 1;
  let requestedFrame = 0;
  let selected = null;
  let pointer = null;
  let playbackRoute = context ? routes.find(route => route.playback) : null;
  let playbackFrame = null;
  let travellerFrame = null;
  let lastCue = null;
  let elapsed = 0;
  let startedAt = null;
  let playbackRate = preferredPlaybackRate;
  let playbackRequest = 0;
  let stopButtons = [];
  let currentStop = null;
  const reducedMotion = playbackRoute ? matchMedia("(prefers-reduced-motion: reduce)") : null;

  const pins = data.places.map((place, index) => {
    const marker = button(String(index + 1), "map-pin");
    marker.setAttribute("aria-label", place.name);
    marker.title = place.name;
    marker.addEventListener("click", () => {
      const entry = playbackRoute?.playback.stops.find(({ stop }) => stop.place.id === place.id);
      if (entry) seekPlayback(entry.time);
      else select("place", place);
    });
    markers.append(marker);
    const option = button(`${index + 1} ${place.name}`, "map-option");
    option.addEventListener("click", () => select("place", place));
    placesList.append(option);
    return { place, marker, option };
  });
  const routeOptions = routes.map(route => {
    const option = button(route.name, "map-option map-route");
    option.style.setProperty("--route-color", routeColors[route.kind]);
    option.addEventListener("click", () => {
      if (playbackRoute && route.playback) {
        if (route !== playbackRoute) {
          playbackRoute = route;
          resetPlayback();
        }
        if (route !== selected?.item) select("route", route);
      } else {
        select("route", route);
      }
    });
    routeList.append(option);
    return { route, option };
  });
  routeGroup.hidden = !routes.length;
  panel.querySelector(".map-note").textContent = routes.length
    ? "地點以現今座標定位，虛線為依史料編繪的路線示意。" + (playbackRoute ? "播放時間經過壓縮。" : "")
    : "此事件以相關地點呈現。地點以現今座標定位。";

  for (const source of [...data.sources, {
    label: "陸地底圖 · Natural Earth（公有領域）",
    url: "https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/",
  }]) {
    const link = document.createElement("a");
    link.textContent = source.label;
    link.href = source.url;
    const item = document.createElement("li");
    item.append(link);
    sources.append(item);
  }

  function project(lon, lat) {
    return [width / 2 + (lon - view.lon) * longitudeScale * scale, height / 2 - (lat - view.lat) * scale];
  }

  function scheduleDraw() {
    if (context && !requestedFrame) requestedFrame = requestAnimationFrame(draw);
  }

  function revealPosition(lon, lat) {
    if (!width || !height) return;
    const [x, y] = project(longitudeNear(lon, view.lon), lat);
    if (x < 18 || x > width - 18 || y < 18 || y > height - 18) {
      view.lon = longitudeNear(lon, home.lon);
      view.lat = lat;
      scheduleDraw();
    }
  }

  function select(type, item) {
    selected = item && selected?.item !== item ? { type, item } : null;
    if (selected?.type === "place") revealPosition(item.lon, item.lat);
    if (selected?.type === "route") Object.assign(view, home, { zoom: 1 });
    for (const { place, marker, option } of pins) {
      const pressed = String(place === selected?.item);
      marker.setAttribute("aria-pressed", pressed);
      option.setAttribute("aria-pressed", pressed);
    }
    for (const { route, option } of routeOptions) {
      option.setAttribute("aria-pressed", String(route === (playbackRoute ?? selected?.item)));
    }
    description.replaceChildren();
    if (selected) {
      const title = document.createElement("strong");
      title.textContent = selected.item.name;
      description.append(title, "　", selected.item.description);
    } else {
      description.textContent = routes.length ? "點選地點或路線，查看它與事件的關係。" : "點選地點，查看它與事件的關係。";
    }
    scheduleDraw();
  }

  function showCue(key, title, text = "") {
    if (key === lastCue) return;
    lastCue = key;
    const heading = document.createElement("strong");
    heading.textContent = title;
    readout.replaceChildren(heading);
    if (text) {
      const body = document.createElement("span");
      body.textContent = text;
      readout.append(body);
    }
  }

  function paintTraveller() {
    if (!travellerFrame || !width || !height) {
      traveller.hidden = true;
      return;
    }
    const [x, y] = project(longitudeNear(travellerFrame.lon, view.lon), travellerFrame.lat);
    traveller.hidden = x < 0 || x > width || y < 0 || y > height;
    traveller.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    if (traveller.dataset.kind === "sea") {
      traveller.toggleAttribute("data-west", Math.cos(travellerFrame.angle) < 0);
    }
  }

  function updatePlaybackProgress(frame) {
    const stop = frame?.stop ?? null;
    const percent = frame?.finished ? 100 : Math.min(99, Math.round(100 * elapsed / playbackRoute.playback.duration));
    if (progress.valueAsNumber !== percent) progress.valueAsNumber = percent;
    const valueText = `${percent}%`;
    if (progressValue.textContent !== valueText) progressValue.textContent = valueText;
    const accessibleValue = stop ? `${valueText}，${stop.place.name}` : valueText;
    if (progress.getAttribute("aria-valuetext") !== accessibleValue) progress.setAttribute("aria-valuetext", accessibleValue);
    updateStopNavigation(stop);
    if (stop === currentStop) return;
    currentStop = stop;
    for (const { control, entry } of stopButtons) {
      if (entry.stop === stop) control.setAttribute("aria-current", "step");
      else control.removeAttribute("aria-current");
    }
  }

  function updateStopNavigation(stop) {
    if (stopNavigation.hidden) return;
    const { previous, next } = getAdjacentStops(playbackRoute.playback.stops, elapsed, stop);
    for (const [control, entry] of [[previousStopButton, previous], [nextStopButton, next]]) {
      const unavailable = String(!entry);
      if (control.getAttribute("aria-disabled") !== unavailable) control.setAttribute("aria-disabled", unavailable);
    }
  }

  function syncStepMode() {
    stepMode.checked = preferredStepMode;
    stopNavigation.hidden = !stepMode.checked;
    updateStopNavigation(playbackFrame?.stop);
  }

  function jumpToAdjacentStop(direction) {
    if (stopNavigation.hidden) return;
    const entry = getAdjacentStops(playbackRoute.playback.stops, elapsed, playbackFrame?.stop)[direction];
    if (entry) seekPlayback(entry.time);
  }

  function showPlaybackFrame(frame, seeking = false) {
    playbackFrame = frame;
    if (seeking) revealPosition(frame.lon, frame.lat);
    if (seeking || !reducedMotion.matches || frame.stop) {
      travellerFrame = frame;
      paintTraveller();
    }
    updatePlaybackProgress(frame);
    if (frame.stop) {
      const { action, place } = frame.stop;
      const { kind, forced } = playbackRoute;
      const labels = {
        ...stopActions,
        departure: forced ? "被迫離開" : kind === "sea" ? "啟航" : "出發",
        arrival: forced ? "被運抵" : stopActions.arrival,
      };
      showCue(frame.stop, `${labels[action]} · ${place.name}`, place.description);
    } else if (seeking) {
      showCue("paused", "已暫停");
    } else {
      const title = playbackRoute.forced ? "被迫遷徙途中" : playbackRoute.kind === "sea" ? "航行中" : "行進中";
      showCue("travelling", title, reducedMotion.matches ? "標記會在下一個沿途地點更新位置。" : "");
    }
  }

  function stopPlaybackClock() {
    cancelAnimationFrame(playbackRequest);
    document.removeEventListener("visibilitychange", pauseIfHidden);
    startedAt = null;
  }

  function pausePlayback() {
    if (startedAt === null) return;
    stopPlaybackClock();
    playButton.textContent = "繼續播放";
    if (!playbackFrame.stop) showCue("paused", "已暫停");
  }

  function pauseIfHidden() {
    if (document.hidden) pausePlayback();
  }

  function resetPlayback() {
    pausePlayback();
    elapsed = 0;
    playbackFrame = null;
    travellerFrame = null;
    traveller.dataset.kind = playbackRoute.forced ? "forced" : playbackRoute.kind;
    paintTraveller();
    playButton.textContent = "播放";
    stopList.replaceChildren();
    stopButtons = playbackRoute.playback.stops.map(entry => {
      const item = document.createElement("li");
      const control = document.createElement("button");
      control.type = "button";
      control.className = "map-option";
      control.textContent = entry.stop.place.name;
      control.addEventListener("click", () => seekPlayback(entry.time));
      item.append(control);
      stopList.append(item);
      return { control, entry };
    });
    updatePlaybackProgress(null);
    showCue("ready", "揀一個沿途地點，或按播放開始。");
  }

  function seekPlayback(time) {
    if (startedAt !== null) stopPlaybackClock();
    const playback = playbackRoute.playback;
    elapsed = range(time, 0, playback.duration);
    const frame = playback.frameAt(elapsed);
    showPlaybackFrame(frame, true);
    playButton.textContent = frame.finished ? "重播" : elapsed === 0 ? "播放" : "繼續播放";
  }

  function setPlaybackRate(rate) {
    if (startedAt !== null && rate !== playbackRate) {
      const now = performance.now();
      const position = playbackElapsed(now, startedAt, playbackRate);
      startedAt = playbackStart(now, position, rate);
    }
    playbackRate = rate;
    rateSelect.value = String(rate);
  }

  function advancePlayback(nextElapsed) {
    const playback = playbackRoute.playback;
    const reached = stepMode.checked && firstCrossedStop(playback.stops, elapsed, nextElapsed);
    elapsed = reached ? reached.time : nextElapsed;
    showPlaybackFrame(playback.frameAt(elapsed));
    return reached;
  }

  function tickPlayback(timestamp) {
    const nextElapsed = Math.max(elapsed, playbackElapsed(timestamp, startedAt, playbackRate));
    const reached = advancePlayback(nextElapsed);
    if (playbackFrame.finished) {
      stopPlaybackClock();
      playButton.textContent = "重播";
    } else if (reached) {
      pausePlayback();
    } else {
      playbackRequest = requestAnimationFrame(tickPlayback);
    }
  }

  if (playbackRoute) {
    playbackPanel.prepend(routeGroup);
    playbackPanel.hidden = false;
    resetPlayback();
    setPlaybackRate(preferredPlaybackRate);
    syncStepMode();
    stepMode.addEventListener("change", () => {
      preferredStepMode = stepMode.checked;
      syncStepMode();
    });
    previousStopButton.addEventListener("click", () => jumpToAdjacentStop("previous"));
    nextStopButton.addEventListener("click", () => jumpToAdjacentStop("next"));
    rateSelect.addEventListener("change", () => {
      preferredPlaybackRate = Number(rateSelect.value);
      setPlaybackRate(preferredPlaybackRate);
    });
    progress.addEventListener("pointerdown", pausePlayback);
    progress.addEventListener("input", () => seekPlayback(playbackRoute.playback.duration * progress.valueAsNumber / 100));
    playButton.addEventListener("click", () => {
      if (startedAt !== null) {
        pausePlayback();
        return;
      }
      if (!playbackFrame || playbackFrame.finished) {
        elapsed = 0;
        Object.assign(view, home, { zoom: 1 });
        scheduleDraw();
      }
      const playback = playbackRoute.playback;
      const currentStopEntry = stepMode.checked && elapsed > 0
        ? playback.stops.find(({ stop }) => stop === playbackFrame?.stop)
        : null;
      if (currentStopEntry) {
        if (advancePlayback(currentStopEntry.resumeTime)) {
          playButton.textContent = playbackFrame.finished ? "重播" : "繼續播放";
          return;
        }
      } else {
        showPlaybackFrame(playback.frameAt(elapsed));
      }
      startedAt = playbackStart(performance.now(), elapsed, playbackRate);
      document.addEventListener("visibilitychange", pauseIfHidden);
      playButton.textContent = "暫停";
      playbackRequest = requestAnimationFrame(tickPlayback);
    });
    disclosure.addEventListener("toggle", () => {
      if (!disclosure.open) pausePlayback();
      else {
        setPlaybackRate(preferredPlaybackRate);
        syncStepMode();
      }
    });
    disclosure.querySelector("summary").addEventListener("click", () => {
      if (disclosure.open) pausePlayback();
    });
  }

  function trace(line, turn) {
    for (let i = 0; i < line.length; i += 1) {
      const [lon, lat] = line[i];
      const [x, y] = project(lon + 360 * turn, lat);
      if (i === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
  }

  function draw() {
    requestedFrame = 0;
    width = stage.clientWidth;
    height = stage.clientHeight;
    if (!width || !height) {
      pausePlayback();
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    const margin = Math.min(36, width * 0.12, height * 0.15);
    scale = view.zoom * Math.min(
      (width - 2 * margin) / (Math.max(extent.east - extent.west, 0.85) * longitudeScale),
      (height - 2 * margin) / Math.max(extent.north - extent.south, 0.85),
    );

    const west = view.lon - width / (2 * scale * longitudeScale);
    const east = view.lon + width / (2 * scale * longitudeScale);
    const south = view.lat - height / (2 * scale);
    const north = view.lat + height / (2 * scale);
    const grid = Math.max(east - west, north - south);
    const step = grid > 105 ? 30 : grid > 35 ? 10 : grid > 12 ? 5 : grid > 4 ? 2 : 0.5;

    context.beginPath();
    for (let lon = Math.ceil(west / step) * step; lon < east; lon += step) {
      const [x] = project(lon, 0);
      context.moveTo(x, 0);
      context.lineTo(x, height);
    }
    for (let lat = Math.ceil(south / step) * step; lat < north; lat += step) {
      const [, y] = project(0, lat);
      context.moveTo(0, y);
      context.lineTo(width, y);
    }
    context.lineWidth = 1;
    context.strokeStyle = "#bdcec7";
    context.stroke();

    function drawCopies(bounds, paint) {
      if (bounds.north < south || bounds.south > north) return;
      const first = Math.ceil((west - bounds.east) / 360);
      const last = Math.floor((east - bounds.west) / 360);
      for (let turn = first; turn <= last; turn += 1) paint(turn);
    }

    context.fillStyle = "#f3ecda";
    context.strokeStyle = "#a5b4a3";
    for (const { rings, bounds } of landShapes) {
      drawCopies(bounds, turn => {
        context.beginPath();
        for (const ring of rings) {
          trace(ring, turn);
          context.closePath();
        }
        context.fill("evenodd");
        context.stroke();
      });
    }
    context.lineCap = "round";
    const activeRoute = playbackRoute ?? (selected?.type === "route" ? selected.item : null);
    for (const route of routes) {
      context.globalAlpha = activeRoute && activeRoute !== route ? 0.28 : 1;
      context.lineWidth = activeRoute === route ? 3.5 : 2.5;
      context.strokeStyle = routeColors[route.kind];
      context.setLineDash(route.kind === "land" ? [2, 5] : [7, 5]);
      drawCopies(route.bounds, turn => {
        context.beginPath();
        trace(route.line, turn);
        context.stroke();
      });
    }
    context.lineCap = "butt";
    context.setLineDash([]);
    context.globalAlpha = 1;

    for (const { place, marker } of pins) {
      const [x, y] = project(longitudeNear(place.lon, view.lon), place.lat);
      marker.hidden = x < 14 || x > width - 14 || y < 14 || y > height - 14;
      if (!marker.hidden) {
        marker.style.left = `${x}px`;
        marker.style.top = `${y}px`;
      }
    }
    zoomIn.disabled = view.zoom >= 4;
    zoomOut.disabled = view.zoom <= 0.65;
    if (travellerFrame) paintTraveller();
  }

  function zoom(factor) {
    view.zoom = range(view.zoom * factor, 0.65, 4);
    scheduleDraw();
  }

  function pan(x, y) {
    view.lon = range(view.lon - x / (scale * longitudeScale), home.lon - 180, home.lon + 180);
    view.lat = range(view.lat + y / scale, -85, 85);
    scheduleDraw();
  }

  zoomIn.addEventListener("click", () => zoom(1.4));
  zoomOut.addEventListener("click", () => zoom(1 / 1.4));
  resetView.addEventListener("click", () => {
    Object.assign(view, home, { zoom: 1 });
    scheduleDraw();
  });
  stage.addEventListener("keydown", event => {
    if (event.target !== stage) return;
    const movement = {
      ArrowLeft: [50, 0], ArrowRight: [-50, 0],
      ArrowUp: [0, 50], ArrowDown: [0, -50],
    }[event.key];
    if (!movement) return;
    event.preventDefault();
    pan(...movement);
  });
  stage.addEventListener("pointerdown", event => {
    if (event.button !== 0 || event.target.closest("button")) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
    stage.classList.add("is-panning");
  });
  stage.addEventListener("pointermove", event => {
    if (pointer?.id !== event.pointerId) return;
    pan(event.clientX - pointer.x, event.clientY - pointer.y);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  stage.addEventListener("lostpointercapture", event => {
    if (pointer?.id !== event.pointerId) return;
    pointer = null;
    stage.classList.remove("is-panning");
  });

  if (context) {
    new ResizeObserver(scheduleDraw).observe(stage);
  } else {
    stage.hidden = true;
    panel.querySelector(".map-actions").hidden = true;
  }
  if (playbackRoute) select("route", playbackRoute);
  else select();
  return panel;
}
