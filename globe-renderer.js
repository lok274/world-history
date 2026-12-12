const radians = Math.PI / 180;
const textureWidth = 1536;
const textureHeight = 768;

let cachedLand = null;
let landMask = null;
let localLandMask = null;
let frameCanvas = null;
let frameImageData = null;

function longitudeNear(lon, reference) {
  return lon + 360 * Math.round((reference - lon) / 360);
}

function getLandMask(land) {
  if (landMask && cachedLand === land) return landMask;

  const canvas = document.createElement("canvas");
  canvas.width = textureWidth;
  canvas.height = textureHeight;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.fillStyle = "#fff";

  for (const polygon of land) {
    const anchor = polygon[0][0][0];
    for (let turn = -1; turn <= 1; turn += 1) {
      context.beginPath();
      for (const ring of polygon) {
        let previousLon = longitudeNear(ring[0][0], anchor);
        for (let index = 0; index < ring.length; index += 1) {
          const [lon, lat] = ring[index];
          previousLon = longitudeNear(lon, previousLon);
          const x = (previousLon + 180 + turn * 360) * textureWidth / 360;
          const y = (90 - lat) * textureHeight / 180;
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.closePath();
      }
      context.fill("evenodd");
    }
  }

  cachedLand = land;
  landMask = context.getImageData(0, 0, textureWidth, textureHeight).data;
  return landMask;
}

function getLocalLandMask(land, view, width, height, radius) {
  if (localLandMask
    && localLandMask.land === land
    && localLandMask.width === Math.ceil(width)
    && localLandMask.height === Math.ceil(height)
    && localLandMask.radius === radius
    && Math.abs(longitudeNear(view.lon, localLandMask.centerLon) - localLandMask.centerLon) < localLandMask.lonMargin
    && Math.abs(view.lat - localLandMask.centerLat) < localLandMask.latMargin) {
    return localLandMask;
  }

  const verticalField = Math.asin(Math.min(1, height / (2 * radius))) / radians;
  const horizontalField = Math.asin(Math.min(1, width / (2 * radius))) / radians;
  const latMargin = Math.max(0.05, verticalField * 1.4);
  const lonMargin = Math.min(180, horizontalField * 1.4 / Math.max(0.15,
    Math.cos((Math.abs(view.lat) + latMargin) * radians)));
  const west = view.lon - lonMargin * 2;
  const east = view.lon + lonMargin * 2;
  const south = Math.max(-90, view.lat - latMargin * 2);
  const north = Math.min(90, view.lat + latMargin * 2);
  const maskWidth = Math.min(2048, Math.max(512, Math.ceil(width * 3)));
  const maskHeight = Math.min(2048, Math.max(512, Math.ceil(height * 3)));
  const canvas = document.createElement("canvas");
  canvas.width = maskWidth;
  canvas.height = maskHeight;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.fillStyle = "#fff";

  for (const polygon of land) {
    const anchor = longitudeNear(polygon[0][0][0], view.lon);
    for (let turn = -1; turn <= 1; turn += 1) {
      context.beginPath();
      for (const ring of polygon) {
        let previousLon = longitudeNear(ring[0][0], anchor);
        for (let index = 0; index < ring.length; index += 1) {
          const [lon, lat] = ring[index];
          previousLon = longitudeNear(lon, previousLon);
          const x = (previousLon + turn * 360 - west) * maskWidth / (east - west);
          const y = (north - lat) * maskHeight / (north - south);
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.closePath();
      }
      context.fill("evenodd");
    }
  }

  localLandMask = {
    land, width: Math.ceil(width), height: Math.ceil(height), radius,
    centerLon: view.lon, centerLat: view.lat, lonMargin, latMargin,
    west, east, south, north, maskWidth, maskHeight,
    data: context.getImageData(0, 0, maskWidth, maskHeight).data,
  };
  return localLandMask;
}

export function projectGlobe(lon, lat, view, width, height, radius) {
  const latitude = lat * radians;
  const centerLatitude = view.lat * radians;
  const longitude = (lon - view.lon) * radians;
  const cosLatitude = Math.cos(latitude);
  const depth = Math.sin(centerLatitude) * Math.sin(latitude)
    + Math.cos(centerLatitude) * cosLatitude * Math.cos(longitude);

  return {
    x: width / 2 + radius * cosLatitude * Math.sin(longitude),
    y: height / 2 - radius * (Math.cos(centerLatitude) * Math.sin(latitude)
      - Math.sin(centerLatitude) * cosLatitude * Math.cos(longitude)),
    visible: depth >= 0,
    depth,
  };
}

function drawGraticule(context, view, width, height, radius) {
  const field = Math.asin(Math.min(1, Math.min(width, height) / (2 * radius))) / radians;
  const steps = [0.1, 0.2, 0.5, 1, 2, 5, 10, 15, 30];
  const step = steps.find(value => value >= field / 3) ?? 30;
  const sampleStep = Math.min(2, step / 5);
  const latitudeRange = Math.min(90, field * 2);
  const longitudeRange = Math.min(180, field * 2 / Math.max(0.2, Math.cos(view.lat * radians)));
  const south = Math.max(-90, view.lat - latitudeRange);
  const north = Math.min(90, view.lat + latitudeRange);
  const west = view.lon - longitudeRange;
  const east = view.lon + longitudeRange;

  context.beginPath();
  for (let lon = Math.ceil(west / step) * step; lon <= east; lon += step) {
    let drawing = false;
    for (let lat = south; lat <= north + sampleStep; lat += sampleStep) {
      const point = projectGlobe(lon, Math.min(lat, north), view, width, height, radius);
      if (!point.visible) {
        drawing = false;
      } else if (drawing) {
        context.lineTo(point.x, point.y);
      } else {
        context.moveTo(point.x, point.y);
        drawing = true;
      }
    }
  }
  for (let lat = Math.ceil(south / step) * step; lat <= north; lat += step) {
    let drawing = false;
    for (let lon = west; lon <= east + sampleStep; lon += sampleStep) {
      const point = projectGlobe(Math.min(lon, east), lat, view, width, height, radius);
      if (!point.visible) {
        drawing = false;
      } else if (drawing) {
        context.lineTo(point.x, point.y);
      } else {
        context.moveTo(point.x, point.y);
        drawing = true;
      }
    }
  }
  context.lineWidth = 0.8;
  context.strokeStyle = "#e2eddd55";
  context.stroke();
}

export function drawGlobe(context, view, width, height, radius, land) {
  if (!width || !height || !radius) return;
  const localMask = radius > 2 * Math.max(width, height)
    ? getLocalLandMask(land, view, width, height, radius)
    : null;
  const mask = localMask?.data ?? getLandMask(land);
  if (!frameCanvas) frameCanvas = document.createElement("canvas");
  const pixelWidth = Math.ceil(width);
  const pixelHeight = Math.ceil(height);
  if (frameCanvas.width !== pixelWidth || frameCanvas.height !== pixelHeight) {
    frameCanvas.width = pixelWidth;
    frameCanvas.height = pixelHeight;
    frameImageData = null;
  }
  const frameContext = frameCanvas.getContext("2d", { willReadFrequently: true });
  if (!frameImageData) frameImageData = frameContext.createImageData(pixelWidth, pixelHeight);
  const pixels = frameImageData.data;
  pixels.fill(0);
  const centerX = width / 2;
  const centerY = height / 2;
  const centerLatitude = view.lat * radians;
  const sinCenter = Math.sin(centerLatitude);
  const cosCenter = Math.cos(centerLatitude);
  const centerLongitude = view.lon * radians;
  const inverseRadius = 1 / radius;

  for (let y = 0; y < pixelHeight; y += 1) {
    const north = (centerY - y - 0.5) * inverseRadius;
    for (let x = 0; x < pixelWidth; x += 1) {
      const east = (x + 0.5 - centerX) * inverseRadius;
      const distanceSquared = east * east + north * north;
      if (distanceSquared > 1) continue;

      const depth = Math.sqrt(1 - distanceSquared);
      const latitude = Math.asin(north * cosCenter + depth * sinCenter);
      const longitude = centerLongitude + Math.atan2(east, depth * cosCenter - north * sinCenter);
      let textureX;
      let textureY;
      let maskRowWidth;
      if (localMask) {
        const nearLongitude = longitudeNear(longitude / radians, localMask.centerLon);
        textureX = Math.floor((nearLongitude - localMask.west) * localMask.maskWidth
          / (localMask.east - localMask.west));
        textureY = Math.floor((localMask.north - latitude / radians) * localMask.maskHeight
          / (localMask.north - localMask.south));
        maskRowWidth = localMask.maskWidth;
      } else {
        const wrappedLongitude = ((longitude / radians + 180) % 360 + 360) % 360;
        textureX = Math.floor(wrappedLongitude * textureWidth / 360);
        textureY = Math.floor((Math.PI / 2 - latitude) * textureHeight / Math.PI);
        maskRowWidth = textureWidth;
      }
      textureX = Math.max(0, Math.min(maskRowWidth - 1, textureX));
      textureY = Math.max(0, Math.min((localMask?.maskHeight ?? textureHeight) - 1, textureY));
      const landAlpha = mask[(textureY * maskRowWidth + textureX) * 4 + 3] / 255;
      const light = 0.55 + 0.45 * depth;
      const index = (y * pixelWidth + x) * 4;
      pixels[index] = (30 + 185 * landAlpha) * light;
      pixels[index + 1] = (98 + 91 * landAlpha) * light;
      pixels[index + 2] = (119 + 25 * landAlpha) * light;
      pixels[index + 3] = Math.min(255, Math.max(0,
        (1 - Math.sqrt(distanceSquared)) * radius * 255));
    }
  }

  frameContext.putImageData(frameImageData, 0, 0);
  context.drawImage(frameCanvas, 0, 0, width, height);
  drawGraticule(context, view, width, height, radius);
  context.beginPath();
  context.arc(centerX, centerY, radius, 0, Math.PI * 2);
  context.lineWidth = 1.5;
  context.strokeStyle = "#d0dfd6aa";
  context.stroke();
}
