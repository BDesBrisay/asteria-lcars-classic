import type { InstrumentPainter } from "./components/lcars-classic/instrument.js";

const TAU = Math.PI * 2;
const AMBER = "#ffbb73";
const CYAN = "#a1b5ff";
const VIOLET = "#cca9ff";

function randomSequence(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function line(ctx: CanvasRenderingContext2D, points: number[][], color: string, width = 1) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function ring(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, color: string, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, TAU);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function label(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, tone: string, size = 10) {
  ctx.font = `500 ${size}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = tone;
  ctx.fillText(value, x, y);
}

function backdrop(ctx: CanvasRenderingContext2D, w: number, h: number, tint: string, stars = false) {
  ctx.fillStyle = "#100b16";
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w * .64, h * .56, 0, w * .64, h * .56, w * .55);
  glow.addColorStop(0, tint);
  glow.addColorStop(1, "#100b1600");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  for (let x = (w % 38) / 2; x < w; x += 38) line(ctx, [[x, 0], [x, h]], "#928acc20");
  for (let y = (h % 38) / 2; y < h; y += 38) line(ctx, [[0, y], [w, y]], "#928acc20");
  if (stars) {
    const random = randomSequence(251);
    for (let i = 0; i < 150; i++) {
      const x = random() * w;
      const y = random() * h;
      const alpha = random();
      const size = alpha > .96 ? 1.75 : .8;
      ctx.fillStyle = `rgba(205,211,247,${alpha * .64 + .08})`;
      ctx.fillRect(x, y, size, size);
      if (alpha > .96) {
        line(ctx, [[x - 2.5, y + .6], [x + 4, y + .6]], "#cdd3f75c");
        line(ctx, [[x + .6, y - 2.5], [x + .6, y + 4]], "#cdd3f75c");
      }
    }
  }
  const edge = "#aaa0d38b";
  const pad = 12;
  const len = 8;
  [[pad, pad, 1, 1], [w - pad, pad, -1, 1], [pad, h - pad, 1, -1], [w - pad, h - pad, -1, -1]]
    .forEach(([x, y, dx, dy]) => line(ctx, [[x + len * dx, y], [x, y], [x, y + len * dy]], edge));
}

function noise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const smoothX = fx * fx * (3 - 2 * fx);
  const smoothY = fy * fy * (3 - 2 * fy);
  function sample(a: number, b: number) {
    const raw = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return raw - Math.floor(raw);
  }
  const top = sample(ix, iy) * (1 - smoothX) + sample(ix + 1, iy) * smoothX;
  const bottom = sample(ix, iy + 1) * (1 - smoothX) + sample(ix + 1, iy + 1) * smoothX;
  return top * (1 - smoothY) + bottom * smoothY;
}

let planetTexture: HTMLCanvasElement | undefined;
function planet(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  if (!planetTexture) {
    const size = 320;
    const texture = document.createElement("canvas");
    texture.width = texture.height = size;
    const painter = texture.getContext("2d");
    if (!painter) return;
    const pixels = painter.createImageData(size, size);
    for (let j = 0; j < size; j++) {
      for (let i = 0; i < size; i++) {
        const px = (i + .5) / (size / 2) - 1;
        const py = (j + .5) / (size / 2) - 1;
        const d = px * px + py * py;
        if (d > 1) continue;
        const z = Math.sqrt(1 - d);
        const u = Math.atan2(px, z) * 2;
        const v = Math.asin(py) * 2;
        const surface = noise(u * 3 + 11, v * 3 + 14) * .57 + noise(u * 8 - 3, v * 9) * .28 + noise(u * 23, v * 26) * .15;
        const clouds = Math.max(0, surface - .43) * 2.3;
        const lit = Math.max(0, px * -.64 + py * -.58 + z * .45);
        const limb = Math.pow(1 - z, 3) * lit;
        const index = (j * size + i) * 4;
        pixels.data[index] = 10 + lit * (24 + clouds * 98) + limb * 67;
        pixels.data[index + 1] = 15 + lit * (64 + clouds * 128) + limb * 117;
        pixels.data[index + 2] = 28 + lit * (92 + clouds * 141) + limb * 134;
        pixels.data[index + 3] = Math.min(1, (1 - Math.sqrt(d)) * 160) * 255;
      }
    }
    painter.putImageData(pixels, 0, 0);
    planetTexture = texture;
  }
  const glow = ctx.createRadialGradient(x, y, radius * .83, x, y, radius * 1.34);
  glow.addColorStop(0, "#72c8eb00");
  glow.addColorStop(.34, "#72c8eb43");
  glow.addColorStop(1, "#72c8eb00");
  ctx.fillStyle = glow;
  ctx.fillRect(x - radius * 1.4, y - radius * 1.4, radius * 2.8, radius * 2.8);
  ctx.drawImage(planetTexture, x - radius, y - radius, radius * 2, radius * 2);
}

function marker(ctx: CanvasRenderingContext2D, x: number, y: number, text: string, tone: string, right = false) {
  ctx.strokeStyle = tone;
  ctx.strokeRect(x - 4.5, y - 4.5, 9, 9);
  ctx.fillStyle = tone;
  ctx.fillRect(x - 1, y - 1, 2, 2);
  if (!text) return;
  ctx.font = '500 10px "IBM Plex Mono", monospace';
  const width = ctx.measureText(text).width + 12;
  const left = right ? x - width - 12 : x + 12;
  ctx.fillStyle = "#121420e8";
  ctx.fillRect(left, y - 10, width, 20);
  ctx.strokeStyle = tone + "59";
  ctx.strokeRect(left + .5, y - 9.5, width - 1, 19);
  label(ctx, text, left + 6, y + 3.5, tone);
}

// Sample an original surface map on the visible hemisphere of Delos IV.
function surveySurface(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, gravity: boolean) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-.22);
  const step = Math.PI / 80;
  for (let row = -34; row < 35; row++) {
    const lat = row * step;
    const parallel = Math.cos(lat);
    for (let col = -39; col < 40; col++) {
      const lon = col * step;
      const mass = Math.sin(lon * 4.6 + lat * 2.2) + .72 * Math.cos(lat * 7.4 - lon * 2)
        + .48 * Math.sin(lon * 9.1 + lat * 4.4) + .22 * Math.cos(lat * 17 + lon * 13);
      if (mass < .28) continue;
      const front = Math.cos(lon);
      ctx.fillStyle = gravity
        ? (mass > 1.12 ? "#af88ae" : "#684f77")
        : (mass > 1.12 ? "#d99d69" : "#986d50");
      const x = r * parallel * Math.sin(lon);
      const y = r * Math.sin(lat);
      ctx.fillRect(x, y, Math.max(.7, r * step * parallel * front * .7), Math.max(.6, r * step * parallel * .50));
    }
  }
  ctx.restore();
}

export function drawOrbit(mode: string, plotted: boolean, appearance: "classic" | "bridge" = "classic"): InstrumentPainter {
  return (ctx, w, h) => {
    const compact = w < 470;
    const cx = w * (compact ? .6 : .59);
    const cy = h * .52;
    const radius = Math.min(w * .22, h * .28);
    const bridge = appearance === "bridge";
    if (bridge) {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);
      const random = randomSequence(413);
      for (let i = 0; i < 76; i++) {
        const x = random() * w, y = random() * h;
        ctx.fillStyle = i % 8 ? "#52475e" : "#aa92aa";
        ctx.fillRect(x, y, i % 8 ? 1 : 2, 1);
      }
      for (let x = 20; x < w - 15; x += 16) {
        line(ctx, [[x, h - 15], [x, h - (x % 64 === 20 ? 22 : 18)]], "#856d81");
      }
    } else {
      backdrop(ctx, w, h, "#211036", true);
    }
    ctx.setLineDash([3, 5]);
    ring(ctx, cx, cy, radius * 2.62, radius * 1.31, "#8077aa79", -.34);
    ctx.setLineDash([]);
    ring(ctx, cx, cy, radius * 2.15, radius * .97, "#a195d295", -.34);
    ring(ctx, cx, cy, radius * 1.59, radius * .74, "#8077aa80", -.34);
    ring(ctx, cx, cy, radius * 1.31, radius * 1.31, "#84cce43d");
    if (bridge) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, TAU);
      ctx.fillStyle = "#080608";
      ctx.fill();
      surveySurface(ctx, cx, cy, radius, mode === "gravity");
      ring(ctx, cx, cy, radius, radius, "#ffbd83");
    } else {
      planet(ctx, cx, cy, radius);
    }
    if (bridge || mode === "gravity") {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-.22);
      ctx.strokeStyle = bridge ? "#cd9e86" : "#a1c7e964";
      ctx.lineWidth = .8;
      for (const latitude of [-.7, -.36, 0, .36, .7]) {
        ctx.beginPath();
        ctx.ellipse(0, radius * latitude, radius * Math.sqrt(1 - latitude ** 2), radius * .09, 0, 0, Math.PI);
        ctx.stroke();
      }
      for (const meridian of [.28, .62, .88]) {
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * meridian, radius, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.beginPath();
    ctx.ellipse(cx, cy, radius * 2.15, radius * .97, -.34, .08, Math.PI - .1);
    ctx.strokeStyle = "#a394d3ad";
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cy, radius * 1.62, radius * .75, -.34, .12, Math.PI - .04);
    ctx.strokeStyle = "#c1acf5aa";
    ctx.stroke();

    const shipX = w * .19;
    const shipY = h * .68;
    const targetX = w * .81;
    const targetY = h * .30;
    ctx.setLineDash(plotted ? [] : [7, 6]);
    ctx.strokeStyle = mode === "gravity" ? VIOLET : AMBER;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(shipX, shipY);
    ctx.bezierCurveTo(w * .32, h * .29, w * .66, h * .18, targetX, targetY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 1;

    ctx.save();
    ctx.translate(shipX, shipY);
    ctx.rotate(.58);
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(7, 7);
    ctx.lineTo(0, 4);
    ctx.lineTo(-7, 7);
    ctx.closePath();
    ctx.fillStyle = AMBER;
    ctx.shadowColor = AMBER;
    ctx.shadowBlur = bridge ? 0 : 13;
    ctx.fill();
    ctx.restore();
    label(ctx, "ASTERIA", Math.max(16, shipX - 26), shipY + 24, AMBER, 11);
    marker(ctx, targetX, targetY, compact ? "" : plotted ? "COURSE LOCK" : "WP-07", AMBER, true);
    marker(ctx, w * .33, h * .28, compact ? "" : "RELAY 04", VIOLET, true);
    if (mode === "contacts") {
      marker(ctx, w * .84, h * .72, "S-19", CYAN, true);
      marker(ctx, w * .38, h * .78, "H-12", CYAN, true);
    }
    if (mode === "gravity") {
      ctx.setLineDash([4, 5]);
      ring(ctx, cx, cy, radius * 1.13, radius * 1.13, "#bca9ffb2");
      ring(ctx, cx, cy, radius * 1.47, radius * 1.47, "#bca9ff99");
      ctx.setLineDash([]);
    }

    line(ctx, [[cx + radius * .52, cy + radius * .75], [cx + radius * .97, cy + radius * 1.15], [Math.min(w - 22, cx + radius * 1.75), cy + radius * 1.15]], "#83d9e58a");
    label(ctx, "DELOS IV", Math.min(w - 72, cx + radius * .98), cy + radius * 1.15 - 7, CYAN);
    const axisColor = "#7a7596";
    line(ctx, [[23, h - 29], [23, h - 47]], axisColor);
    line(ctx, [[23, h - 29], [41, h - 29]], axisColor);
    label(ctx, "Y", 20, h - 51, axisColor, 8);
    label(ctx, "X", 44, h - 26, axisColor, 8);
  };
}
