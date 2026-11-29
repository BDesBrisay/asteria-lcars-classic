import type { InstrumentPainter } from "./components/lcars-classic/instrument.js";

export type DeckPlan = "bridge" | "science" | "reactor";
const wall = "#f6b572", light = "#ffe0a7", lavender = "#b7a2df", peach = "#d48d78";
const tau = Math.PI * 2;

/** Architectural plans are drawn in a common 640 × 320 coordinate system. */
export function drawDeckPlan(deck: DeckPlan): InstrumentPainter {
  return (c, width, height) => {
    c.save();
    c.fillStyle = "#040407"; c.fillRect(0, 0, width, height);
    const scale = Math.min(width / 640, height / 320);
    c.translate((width - 640 * scale) / 2, (height - 320 * scale) / 2);
    c.scale(scale, scale);
    function shape(d: string, fill: string, stroke = wall, lineWidth = 1.5) {
      const path = new Path2D(d);
      c.fillStyle = fill; c.fill(path);
      c.strokeStyle = stroke; c.lineWidth = lineWidth; c.stroke(path);
    }
    function line(x: number, y: number, x2: number, y2: number, color: string, thickness = 1) {
      c.strokeStyle = color; c.lineWidth = thickness;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
    }
    function box(x: number, y: number, w: number, h: number, fill: string, edge?: string) {
      c.fillStyle = fill; c.fillRect(x, y, w, h);
      if (edge) { c.strokeStyle = edge; c.lineWidth = 1; c.strokeRect(x, y, w, h); }
    }
    function arc(x: number, y: number, rx: number, ry: number, start: number, end: number, color: string, weight = 1) {
      c.beginPath(); c.ellipse(x, y, rx, ry, 0, start, end);
      c.strokeStyle = color; c.lineWidth = weight; c.stroke();
    }
    function sector(x: number, y: number, rx: number, ry: number, inner: number, a: number, b: number, fill: string, stroke: string) {
      c.beginPath(); c.ellipse(x, y, rx, ry, 0, a, b); c.ellipse(x, y, rx * inner, ry * inner, 0, b, a, true); c.closePath();
      c.fillStyle = fill; c.fill(); c.strokeStyle = stroke; c.lineWidth = 1; c.stroke();
    }
    function chair(x: number, y: number, angle = 0) {
      c.save(); c.translate(x, y); c.rotate(angle);
      shape("M-7 -6 Q0 -9 7 -6 L7 4 L4 8 L-4 8 L-7 4 Z", "#6a4b46", light, 1);
      box(-8, -4, 2, 9, wall); box(6, -4, 2, 9, wall); line(-4, -4, 4, -4, light); c.restore();
    }
    function consoleBank(x: number, y: number, count: number, angle = 0) {
      c.save(); c.translate(x, y); c.rotate(angle);
      for (let i = 0; i < count; i++) {
        box(i * 10, 0, 8, 8, i % 4 === 0 ? "#a88aaa" : "#765b72", lavender);
        box(i * 10 + 1, 2, 5, 1.6, i % 3 === 0 ? light : lavender);
      }
      c.restore();
    }
    // Registration marks and coordinate ticks lie outside the pressure boundary.
    for (let x = 12; x < 640; x += 20) line(x, 12, x, x % 100 === 12 ? 20 : 16, "#594951");
    for (let y = 25; y < 315; y += 20) line(8, y, y % 100 === 25 ? 16 : 12, y, "#594951");
    c.setLineDash([2, 7]); line(15, 161, 628, 161, "#5e4c55"); line(320, 17, 320, 306, "#5e4c55"); c.setLineDash([]);
    if (deck === "bridge") {
      // Main pressure hull, annular passage, outer radial compartments.
      for (let i = 0; i < 34; i++) {
        const a = i * tau / 34 + .009, b = (i + 1) * tau / 34 - .009;
        sector(319, 163, 254, 130, .84, a, b, ["#553a31", "#815a40", "#664a3a", "#957054"][i % 4], wall);
        sector(319, 163, 216, 111, .94, a, b, "#332522", "#966b50");
        const middle = (a + b) / 2;
        c.save(); c.translate(319 + 236 * Math.cos(middle), 163 + 120 * Math.sin(middle));
        c.rotate(Math.atan2(120 * Math.cos(middle), -236 * Math.sin(middle)));
        for (let j = 0; j < 4; j++) box(-9 + j * 5, -4, 3, 4, j === 0 ? "#f5c78e" : "#b59878");
        line(-10, 3, 10, 3, "#301f1d", 1.4); c.restore();
      }
      for (const k of [1, .978, .828]) arc(319, 163, 257 * k, 132 * k, 0, tau, wall, k === 1 ? 2 : 1);
      // Bridge shell with side passages and the forward screen.
      shape("M165 143 Q176 101 230 76 Q319 35 413 78 Q453 97 473 139 L473 184 Q452 232 396 249 Q315 274 243 248 Q186 229 165 188 Z", "#191316", light, 2.4);
      for (let k = 0; k < 3; k++) {
        arc(319, 151, 99 + k * 4, 57 + k * 3, 0, Math.PI, "#755a51", 1);
        arc(319, 169, 106 + k * 5, 68 + k * 3, Math.PI * 1.13, Math.PI * 1.87, "#6d5250", 1.25);
      }
      for (const side of [-1, 1]) {
        c.save(); c.translate(319, 0); c.scale(side, 1);
        shape("M77 91 L99 102 L116 119 L111 130 L88 119 L69 105 Z", "#725a69", lavender);
        for (let j = 0; j < 4; j++) box(81 + j * 7, 104 + j * 4, 5, 3, j % 2 ? wall : lavender);
        for (let j = 0; j < 3; j++) chair(78 + j * 11, 116 + j * 6, -.5);
        shape("M70 184 Q89 181 106 163 L115 172 Q95 198 76 201 Z", "#977957", wall);
        for (let j = 0; j < 5; j++) line(77 + j * 6, 188 - j * 3, 82 + j * 6, 191 - j * 3, light);
        c.restore();
      }
      for (const side of [-1, 1]) {
        c.save(); c.translate(319, 0); c.scale(side, 1);
        shape("M122 129 L154 111 L185 125 L187 148 L155 163 L127 151 Z", "#563f49", lavender);
        shape("M126 190 L157 167 L193 176 L181 207 L150 222 L121 210 Z", "#654b39", wall);
        for (let n = 0; n < 5; n++) line(143 + n * 6, 124, 146 + n * 6, 138, "#b5a0ba");
        arc(157, 191, 13, 12, 0, tau, wall); arc(157, 191, 8, 7, 0, tau, wall);
        c.restore();
      }
      arc(319, 169, 143, 89, Math.PI * 1.13, Math.PI * 1.87, peach, 9);
      arc(319, 169, 146, 88, Math.PI * 1.16, Math.PI * 1.84, light, 2);
      for (let j = 0; j < 17; j++) sector(319, 151, 134, 90, .84, j * Math.PI / 17 + .022, (j + 1) * Math.PI / 17 - .022, j % 3 ? "#8a6b72" : "#c4a4ad", lavender);
      for (const x of [268, 347]) {
        shape(`M${x - 14} 117 q15 -8 31 0 l-2 10 q-14 -5 -27 0 Z`, "#97765c", light);
        chair(x + 1, 138);
      }
      chair(319, 159); chair(297, 166, -.16); chair(341, 166, .16);
      for (let i = 0; i < 7; i++) { line(270 + i * 15, 210, 276 + i * 15, 217, "#ccaba2", 2); }
      for (let i = 0; i < 17; i++) {
        const a = (i + .5) * Math.PI / 17;
        c.save(); c.translate(319 + 124 * Math.cos(a), 151 + 83 * Math.sin(a));
        c.rotate(Math.atan2(83 * Math.cos(a), -124 * Math.sin(a)));
        for (let j = 0; j < 4; j++) box(-7 + j * 4, -2, 3, 2, j % 2 ? light : "#715a83");
        c.restore();
      }
      line(270, 261, 369, 261, wall, 3);
    } else if (deck === "science") {
      shape("M66 120 L125 57 L328 32 L501 68 L568 122 L568 206 L503 248 L327 283 L135 256 L66 214 Z", "#19151f", lavender, 3);
      for (const side of [-1, 1]) {
        c.save(); c.translate(315, 160); c.scale(side, 1);
        shape("M95 -87 L173 -71 L229 -30 L228 25 L173 52 L105 49 Z", "#403549", lavender);
        for (let i = 0; i < 3; i++) { consoleBank(126, -47 + i * 24, 6); chair(122, -42 + i * 24, -1.57); }
        shape("M82 59 L178 66 L133 92 L71 108 Z", "#715a4d", wall);
        c.restore();
      }
      for (let i = 0; i < 24; i++) sector(314, 155, 110, 91, .84, i * tau / 24 + .018, (i + 1) * tau / 24 - .018, i % 4 ? "#5e5176" : "#ae96bf", lavender);
      for (const r of [1, .75, .44]) arc(314, 155, 82 * r, 61 * r, 0, tau, lavender, 1.8);
      for (const x of [284, 314, 345]) arc(x, 155, 9, 54, 0, tau, "#887794");
      consoleBank(276, 239, 8);
    } else {
      shape("M79 95 L133 48 L492 48 L558 91 L558 229 L502 268 L134 268 L79 224 Z", "#1f1718", wall, 3);
      for (const y of [71, 223]) {
        for (let n = 0; n < 11; n++) {
          const x = 134 + n * 34;
          box(x, y, 27, 21, "#6d4f44", wall);
          for (let fin = 0; fin < 4; fin++) box(x + 3 + fin * 6, y + 3, 3, 15, fin % 2 ? "#bf977a" : "#a67d6b");
        }
      }
      for (const side of [-1, 1]) {
        c.save(); c.translate(319, 160); c.scale(side, 1);
        shape("M43 -17 L81 -17 L116 -46 L194 -46 L194 -29 L122 -29 L87 3 L40 3 Z", "#815c58", peach);
        shape("M43 8 L92 8 L126 39 L193 39 L193 52 L118 52 L86 23 L43 23 Z", "#55506a", lavender);
        consoleBank(130, -14, 6); c.restore();
      }
      for (let i = 0; i < 16; i++) sector(319, 157, 65, 65, .75, i * tau / 16 + .024, (i + 1) * tau / 16 - .024, i % 2 ? "#a98fba" : "#6a607d", lavender);
      for (const r of [43, 32, 20, 9]) arc(319, 157, r, r, 0, tau, light, 2);
    }
    if (width >= 500) {
      const marks = {
        bridge: [[119, 87, 68, 57, "PORT ACCESS"], [504, 93, 557, 64, "TURBOLIFT"], [191, 258, 94, 285, "AFT GALLERY"]],
        science: [[139, 87, 67, 51, "SENSOR LAB"], [394, 210, 495, 284, "PROJECTOR"]],
        reactor: [[158, 86, 79, 43, "PHASE BANK"], [384, 158, 497, 287, "EPS TRANSFER"]],
      } as const;
      for (const [x, y, endX, endY, label] of marks[deck]) {
        const left = endX < x;
        line(x, y, left ? endX + 18 : endX - 18, endY, "#a48a95");
        line(left ? endX + 18 : endX - 18, endY, endX, endY, "#a48a95");
        c.font = '500 11px "Barlow Condensed", sans-serif';
        c.fillStyle = "#d2b7cb"; c.textAlign = left ? "left" : "right"; c.fillText(label, endX, endY - 4);
        c.textAlign = "left";
      }
    }
    c.restore();
  };
}
