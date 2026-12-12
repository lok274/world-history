import { land } from "./assets/world-land.js";
import { drawGlobe, projectGlobe } from "./globe-renderer.js";
import { makeEvidenceDisclosure } from "./evidence-ui.js?v=reading-1";
import { earlyMaps } from "./map-data-early.js?v=reading-1";
import { lateMaps } from "./map-data-late.js?v=reading-1";
import { buildRoutePlayback, firstCrossedStop, getAdjacentStops, playbackElapsed, playbackStart } from "./route-playback.js?v=evidence-1";

const eventMaps = { ...earlyMaps, ...lateMaps };
const routeColors = { sea: "#ffcf7a", land: "#a04b31", mixed: "#c4a1e7" };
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
  const cueEvidence = panel.querySelector(".map-cue-evidence");
  const traveller = panel.querySelector(".map-route-marker");
  const zoomIn = panel.querySelector(".map-zoom-in");
  const zoomOut = panel.querySelector(".map-zoom-out");
  const fullView = panel.querySelector(".map-full-view");
  const resetView = panel.querySelector(".map-reset");
  const description = panel.querySelector(".map-description");
  const mapEvidence = panel.querySelector(".map-evidence");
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
    return { ...route, points, line, playback };
  });
  const coordinates = [...data.places.map(({ lon, lat }) => [lon, lat]), ...routes.flatMap(route => route.points)];
  const extent = eventBounds(coordinates);
  const home = { lon: (extent.west + extent.east) / 2, lat: (extent.south + extent.north) / 2 };
  const view = { ...home, zoom: 1 };
  const angularSpan = Math.max(extent.east - extent.west, extent.north - extent.south, 1);
  const minimumZoom = Math.sin(Math.min(85, angularSpan / 2) * Math.PI / 180);
  let width = 0;
  let height = 0;
  let radius = 1;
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
    marker.addEventListener("focus", scheduleDraw);
    marker.addEventListener("blur", scheduleDraw);
    marker.addEventListener("click", () => {
      const entry = playbackRoute?.playback.stops.find(({ stop }) => stop.place.id === place.id);
      if (entry) seekPlayback(entry.time);
      select("place", place);
    });
    const label = document.createElement("span");
    label.className = "map-place-label";
    label.textContent = place.name;
    label.setAttribute("aria-hidden", "true");
    label.hidden = true;
    markers.append(marker, label);
    const option = button(`${index + 1} ${place.name}`, "map-option");
    option.addEventListener("click", () => select("place", place));
    placesList.append(option);
    return { place, marker, label, option };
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
    ? "拖曳地球轉動，放大可查看密集地名。地點以現今座標定位，虛線為依史料編繪的路線示意。" + (playbackRoute ? "播放時間經過壓縮。" : "")
    : "拖曳地球轉動，放大可查看密集地名。此事件以相關地點呈現，地點以現今座標定位。";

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
    return projectGlobe(lon, lat, view, width, height, radius);
  }

  function scheduleDraw() {
    if (context && !requestedFrame) requestedFrame = requestAnimationFrame(draw);
  }

  function revealPosition(lon, lat) {
    if (!width || !height) return;
    const position = project(lon, lat);
    if (!position.visible || position.x < width * 0.18 || position.x > width * 0.82 || position.y < height * 0.18 || position.y > height * 0.82) {
      view.lon = longitudeNear(lon, view.lon);
      view.lat = range(lat, -80, 80);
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
    mapEvidence.replaceChildren();
    const label = selected?.type === "place" ? "查看地點依據" : "查看路線依據";
    const evidence = makeEvidenceDisclosure(selected?.item.evidence, data.sources, label);
    if (evidence) mapEvidence.append(evidence);
    scheduleDraw();
  }

  function showCue(key, title, text = "", claims = null) {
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
    cueEvidence.replaceChildren();
    const evidence = makeEvidenceDisclosure(claims, data.sources, "查看此站依據");
    if (evidence) {
      evidence.addEventListener("toggle", () => {
        if (evidence.open) pausePlayback();
      });
      cueEvidence.append(evidence);
    }
  }

  function paintTraveller() {
    if (!travellerFrame || !width || !height) {
      traveller.hidden = true;
      return;
    }
    const position = project(travellerFrame.lon, travellerFrame.lat);
    traveller.hidden = !position.visible || position.x < 0 || position.x > width || position.y < 0 || position.y > height;
    traveller.style.transform = `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`;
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
    scheduleDraw();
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
    if (seeking || !reducedMotion.matches || frame.stop) revealPosition(frame.lon, frame.lat);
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
      showCue(frame.stop, `${labels[action]} · ${place.name}`, place.description, frame.stop.evidence);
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

  function horizonPoint(from, to) {
    let front = project(...from).visible ? from : to;
    let back = front === from ? to : from;
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const midpoint = [(front[0] + back[0]) / 2, (front[1] + back[1]) / 2];
      if (project(...midpoint).visible) front = midpoint;
      else back = midpoint;
    }
    return project(...front);
  }

  function traceRoute(line) {
    let previous = line[0];
    let projectedPrevious = project(...previous);
    if (projectedPrevious.visible) context.moveTo(projectedPrevious.x, projectedPrevious.y);
    for (let index = 1; index < line.length; index += 1) {
      const start = line[index - 1];
      const end = line[index];
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(end[0] - start[0]), Math.abs(end[1] - start[1])) / 3));
      for (let step = 1; step <= steps; step += 1) {
        const fraction = step / steps;
        const current = [start[0] + (end[0] - start[0]) * fraction, start[1] + (end[1] - start[1]) * fraction];
        const projected = project(...current);
        if (projectedPrevious.visible && projected.visible) {
          context.lineTo(projected.x, projected.y);
        } else if (projectedPrevious.visible) {
          const edge = horizonPoint(previous, current);
          context.lineTo(edge.x, edge.y);
        } else if (projected.visible) {
          const edge = horizonPoint(previous, current);
          context.moveTo(edge.x, edge.y);
          context.lineTo(projected.x, projected.y);
        }
        previous = current;
        projectedPrevious = projected;
      }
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
    radius = view.zoom * Math.min(width, height) * 0.44 / Math.sin(Math.min(85, angularSpan / 2) * Math.PI / 180);
    drawGlobe(context, view, width, height, radius, land);
    context.lineCap = "round";
    const activeRoute = playbackRoute ?? (selected?.type === "route" ? selected.item : null);
    for (const route of routes) {
      context.globalAlpha = activeRoute && activeRoute !== route ? 0.28 : 1;
      context.lineWidth = activeRoute === route ? 3.5 : 2.5;
      context.strokeStyle = routeColors[route.kind];
      context.setLineDash(route.kind === "land" ? [2, 5] : [7, 5]);
      context.beginPath();
      traceRoute(route.line);
      context.stroke();
    }
    context.lineCap = "butt";
    context.setLineDash([]);
    context.globalAlpha = 1;

    const visiblePins = [];
    const pinRadius = parseFloat(getComputedStyle(pins[0].marker).width) / 2;
    const spacing = pinRadius + 1;
    for (const { place, marker, label } of pins) {
      const position = project(place.lon, place.lat);
      marker.hidden = !position.visible || position.x < pinRadius || position.x > width - pinRadius
        || position.y < pinRadius || position.y > height - pinRadius;
      label.hidden = true;
      if (!marker.hidden) {
        marker.style.left = `${position.x}px`;
        marker.style.top = `${position.y}px`;
        visiblePins.push({ place, marker, label, position });
      }
    }
    zoomIn.disabled = view.zoom >= 4;
    zoomOut.disabled = view.zoom <= minimumZoom;
    if (travellerFrame) paintTraveller();

    const activePin = visiblePins.find(({ marker }) => marker === document.activeElement)
      ?? visiblePins.find(({ place }) => place === selected?.item)
      ?? visiblePins.find(({ place }) => place.id === currentStop?.place.id);
    const orderedPins = activePin
      ? [activePin, ...visiblePins.filter(pin => pin !== activePin)]
      : visiblePins;
    const shownPins = [];
    for (const pin of orderedPins) {
      const overlapsPin = shownPins.some(other =>
        Math.hypot(pin.position.x - other.position.x, pin.position.y - other.position.y) < spacing * 2);
      pin.marker.hidden = overlapsPin;
      if (!overlapsPin) shownPins.push(pin);
    }
    const occupied = shownPins.map(({ position }) => ({
      left: position.x - spacing, right: position.x + spacing,
      top: position.y - spacing, bottom: position.y + spacing,
    }));
    if (travellerFrame && !traveller.hidden) {
      const position = project(travellerFrame.lon, travellerFrame.lat);
      const size = traveller.offsetWidth / 2;
      occupied.push({ left: position.x - size, right: position.x + size, top: position.y - size, bottom: position.y + size });
    }

    for (const pin of shownPins) {
      const { label, position } = pin;
      label.hidden = false;
      label.classList.toggle("is-active", pin === activePin);
      const labelWidth = label.offsetWidth;
      const labelHeight = label.offsetHeight;
      const offset = Math.max(spacing, travellerFrame ? traveller.offsetWidth / 2 : 0) + 5;
      const left = position.x - labelWidth - offset;
      const right = position.x + offset;
      const centered = range(position.x - labelWidth / 2, 4, width - labelWidth - 4);
      const middle = range(position.y - labelHeight / 2, 4, height - labelHeight - 4);
      const horizontal = position.x > width / 2
        ? [[left, middle], [right, middle]]
        : [[right, middle], [left, middle]];
      const candidates = [...horizontal, [centered, position.y - labelHeight - offset], [centered, position.y + offset]]
        .map(([x, y]) => ({ left: x, right: x + labelWidth, top: y, bottom: y + labelHeight }))
        .filter(box => box.left >= 4 && box.right <= width - 4 && box.top >= 4 && box.bottom <= height - 4);
      const placement = candidates.find(box => occupied.every(other =>
        box.right + 4 <= other.left || other.right + 4 <= box.left
        || box.bottom + 4 <= other.top || other.bottom + 4 <= box.top));
      label.hidden = !placement;
      if (placement) {
        label.style.left = `${placement.left}px`;
        label.style.top = `${placement.top}px`;
        occupied.push(placement);
      }
    }
  }

  function zoom(factor) {
    view.zoom = range(view.zoom * factor, minimumZoom, 4);
    scheduleDraw();
  }

  function pan(x, y) {
    view.lon -= x / (radius * Math.max(0.25, Math.cos(view.lat * Math.PI / 180))) * 180 / Math.PI;
    view.lat = range(view.lat + y / radius * 180 / Math.PI, -80, 80);
    scheduleDraw();
  }

  zoomIn.addEventListener("click", () => zoom(1.4));
  zoomOut.addEventListener("click", () => zoom(1 / 1.4));
  fullView.addEventListener("click", () => {
    view.zoom = minimumZoom;
    scheduleDraw();
  });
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
    const observer = new ResizeObserver(scheduleDraw);
    observer.observe(stage);
    // A text-size change can alter label bounds without resizing the canvas.
    observer.observe(panel.querySelector(".map-heading h3"));
    document.fonts?.ready.then(scheduleDraw);
  } else {
    stage.hidden = true;
    panel.querySelector(".map-actions").hidden = true;
  }
  if (playbackRoute) select("route", playbackRoute);
  else select();
  return panel;
}
