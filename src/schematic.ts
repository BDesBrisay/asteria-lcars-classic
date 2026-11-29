import type { InstrumentPainter } from "./components/lcars-classic/instrument.js";

export type ShipSystem = "overview" | "propulsion" | "habitation" | "defense";
const amber = "#ffbc7a";
const orchid = "#e4a0dc";
const blue = "#a2b1ff";
const lilac = "#cbb0fc";
const muted = "#84536f";
const ink = "#0d0812";

function path(ctx: CanvasRenderingContext2D, points: number[][], color: string, weight = 1) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color;
  ctx.lineWidth = weight;
  ctx.stroke();
}

function text(ctx: CanvasRenderingContext2D, string: string, x: number, y: number, color = amber, size = 9) {
  ctx.fillStyle = color;
  ctx.font = `500 ${size}px "IBM Plex Mono", monospace`;
  ctx.fillText(string, x, y);
}

function ring(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function guideGrid(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w * .5, h * .46, 5, w * .5, h * .46, w * .62);
  glow.addColorStop(0, "#3c162f");
  glow.addColorStop(.5, "#1a1022");
  glow.addColorStop(1, "#0d081200");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  for (let x = 18; x < w; x += 23) path(ctx, [[x, 0], [x, h]], x % 4 === 2 ? "#b77ca333" : "#b77ca31a");
  for (let y = 14; y < h; y += 23) path(ctx, [[0, y], [w, y]], y % 4 === 2 ? "#b77ca333" : "#b77ca31a");
  ctx.fillStyle = "#140d1d3c";
  for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
}

const saucer = "M45 170 Q58 156 121 148 Q149 143 212 132 Q234 127 271 127 L316 125 Q345 109 382 110 L413 119 L482 133 Q507 143 509 154 L473 165 L441 177 L287 195 Q228 196 170 191 L91 182 Z";
const crown = "M314 126 L334 114 L350 109 L364 100 L386 100 L409 111 L424 122";
const spine = "M341 186 L415 178 L476 164 Q510 161 546 170 L609 185 L671 180 L722 161 L763 160 L767 171 L726 203 L672 225 L594 242 L538 246 L480 239 L450 225 L421 214 L394 209 L378 195 Z";
const nacelle = "M485 85 L510 73 L554 72 L572 78 L715 78 L757 65 L821 65 L853 72 L844 83 L811 93 L737 107 L707 116 L572 116 L543 107 L508 108 L495 101 Z";
const fin = "M519 179 L582 142 L609 115 L662 115 L637 136 L607 175 L571 193 Z";
const lower = "M489 235 L541 242 L616 239 L635 244 L603 258 L542 259 L507 251 Z";

function fillHull(ctx: CanvasRenderingContext2D, shape: string, stroke: string, shade: string, upper: number, lower: number) {
  const outline = new Path2D(shape);
  const fill = ctx.createLinearGradient(0, upper, 0, lower);
  fill.addColorStop(0, shade);
  fill.addColorStop(1, "#190e1d");
  ctx.fillStyle = fill;
  ctx.fill(outline);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.35;
  ctx.stroke(outline);
  return outline;
}

function hullStrata(ctx: CanvasRenderingContext2D, shape: Path2D, y1: number, y2: number, depth: number, tone: string) {
  ctx.save();
  ctx.clip(shape);
  for (let i = 0; i < depth; i++) {
    const y = y1 + i * (y2 - y1) / depth;
    path(ctx, [[40, y], [170, y + 7], [306, y + 2], [430, y - 5], [602, y + 5], [858, y - 12]], tone);
  }
  for (let i = 0; i < 30; i++) {
    const x = 55 + i * 28;
    const y = y1 + (i * 23 % Math.max(1, y2 - y1));
    path(ctx, [[x + 4, y - 13], [x, y], [x + 4, y + 12]], tone);
  }
  ctx.restore();
}

function windowRow(ctx: CanvasRenderingContext2D, x: number, y: number, count: number, spacing: number, slope: number, tone: string) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = i % 5 ? tone : "#ffe3b7";
    const extra = i % 7 === 0 ? 1.5 : 0;
    ctx.fillRect(x + i * spacing, y + i * slope + extra, 2.5, 1.8);
  }
}

function callout(ctx: CanvasRenderingContext2D, points: number[][], name: string, code: string, tone: string) {
  path(ctx, points, tone);
  const [startX, startY] = points[0];
  const [x, y] = points[points.length - 1];
  ctx.fillStyle = tone;
  ctx.fillRect(startX - 2, startY - 2, 4, 4);
  ctx.font = '500 10px "IBM Plex Mono", monospace';
  const right = x > points[points.length - 2][0];
  const tx = right ? x - ctx.measureText(name).width : x;
  text(ctx, name, tx, y - 7, tone, 10);
  const smallWidth = code.length * 5;
  text(ctx, code, right ? x - smallWidth : x, y + 12, "#c294ae", 8);
}

function miniature(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.fillStyle = "#2b1727";
  ctx.lineWidth = 1;
  const hull = new Path2D("M-64 2 Q-41 -16 0 -18 Q41 -16 64 2 Q36 10 11 12 L9 24 L-9 24 L-11 12 Q-36 10 -64 2 Z");
  ctx.fill(hull);
  ctx.stroke(hull);
  path(ctx, [[-57, 4], [-38, 7], [0, 9], [38, 7], [57, 4]], "#b985a9");
  path(ctx, [[-21, 12], [-74, 18], [-84, 3]], color);
  path(ctx, [[21, 12], [74, 18], [84, 3]], color);
  ring(ctx, -84, 2, 9, lilac);
  ring(ctx, 84, 2, 9, lilac);
  ring(ctx, 0, 2, 5, amber);
  ctx.restore();
}

export function drawSchematic(system: ShipSystem): InstrumentPainter {
  return (ctx, w, h) => {
    guideGrid(ctx, w, h);
    ctx.save();
    const scale = Math.min((w - 14) / 925, (h - 10) / 426);
    ctx.translate((w - 925 * scale) / 2, (h - 426 * scale) / 2);
    ctx.scale(scale, scale);
    const faint = "#dba3b75c";
    const drive = system === "propulsion" ? "#ffe090" : lilac;
    const habit = system === "habitation" ? "#ffea95" : amber;
    const defense = system === "defense" ? "#ffecb1" : orchid;
    path(ctx, [[28, 308], [897, 308]], "#674058");
    path(ctx, [[43, 56], [43, 288], [884, 288]], "#674058");
    ctx.setLineDash([6, 7]);
    path(ctx, [[44, 177], [877, 177]], faint);
    path(ctx, [[476, 45], [476, 282]], faint);
    ctx.setLineDash([]);

    const tail = fillHull(ctx, lower, "#b783a9", "#684155", 234, 260);
    const truss = fillHull(ctx, fin, "#bc8dcd", "#5e3b68", 115, 182);
    hullStrata(ctx, truss, 125, 191, 9, "#e0abcd52");
    hullStrata(ctx, tail, 234, 260, 4, faint);
    const housing = fillHull(ctx, spine, "#edabaf", "#664050", 161, 248);
    hullStrata(ctx, housing, 169, 247, 9, "#f8ae9264");
    ctx.save();
    ctx.clip(housing);
    for (let x = 456; x < 734; x += 18) {
      ctx.strokeStyle = "#eea58c64";
      ctx.strokeRect(x, 191 + x % 13, 13, 20);
    }
    ctx.restore();
    windowRow(ctx, 465, 214, 19, 7.5, .68, "#f9b695");
    windowRow(ctx, 625, 211, 15, 5.5, -1.2, "#b6bfff");
    windowRow(ctx, 520, 248, 15, 4.4, .08, "#f9b695");
    const core = new Path2D("M559 206 L574 195 L586 195 L598 205 L598 222 L585 233 L574 232 L559 222 Z");
    ctx.fillStyle = system === "propulsion" ? "#a35838" : "#62374d";
    ctx.fill(core);
    ctx.strokeStyle = drive; ctx.stroke(core);
    for (let j = 199; j <= 227; j += 5) path(ctx, [[579, j], [594, j]], drive);
    path(ctx, [[572, 199], [572, 229]], drive, 2);
    ring(ctx, 578, 214, 23, "#e5abdf70");

    const engine = fillHull(ctx, nacelle, drive, "#5e4280", 65, 115);
    hullStrata(ctx, engine, 75, 113, 7, "#d8a5db64");
    const engineBand = new Path2D("M518 87 L719 89 L758 77 L824 76 L812 85 L732 100 L556 102 L523 99 Z");
    const bandFill = ctx.createLinearGradient(518, 85, 823, 93);
    bandFill.addColorStop(0, "#e0a7df");
    bandFill.addColorStop(.23, "#6361ac");
    bandFill.addColorStop(.67, "#aea0fa");
    bandFill.addColorStop(1, "#eeb7ff");
    ctx.fillStyle = bandFill;
    ctx.fill(engineBand);
    ctx.strokeStyle = drive;
    ctx.stroke(engineBand);
    for (let x = 549; x <= 721; x += 8) path(ctx, [[x, 89], [x - 2, 100]], "#241637");
    const cap = new Path2D("M487 86 L506 77 L526 78 L537 89 L527 101 L509 105 L495 99 Z");
    ctx.fillStyle = "#b85852"; ctx.fill(cap); ctx.strokeStyle = "#ffc0a2"; ctx.stroke(cap);
    path(ctx, [[501, 87], [520, 87], [526, 91], [518, 97], [501, 97]], "#ffe3aa", 1.3);
    windowRow(ctx, 557, 108, 20, 7.2, 0, "#e9c4fa");

    const habitat = fillHull(ctx, saucer, habit, system === "habitation" ? "#a86151" : "#7d493e", 117, 195);
    hullStrata(ctx, habitat, 129, 198, 10, "#ffbf8c7b");
    path(ctx, [[54, 169], [93, 161], [169, 153], [238, 146], [317, 140], [421, 140], [477, 146], [502, 151]], "#ffe0ac", 1.2);
    path(ctx, [[61, 176], [140, 181], [225, 186], [285, 187], [405, 174], [463, 167]], defense, system === "defense" ? 2.8 : 1.2);
    fillHull(ctx, crown + " Z", "#fbc59f", "#74475e", 100, 127);
    path(ctx, [[343, 114], [360, 111], [391, 111], [409, 119]], "#ffe3b7");
    windowRow(ctx, 107, 163, 17, 6.3, -.57, "#f8a879");
    windowRow(ctx, 226, 158, 21, 7.1, -.16, "#ffe6b5");
    windowRow(ctx, 266, 173, 22, 6.5, -.38, "#ffc6a2");
    windowRow(ctx, 135, 176, 14, 5.8, .35, "#c399fc");
    ctx.save();
    ctx.translate(290, 168);
    ctx.rotate(-.09);
    text(ctx, "NX–92704", 0, 0, "#ffd9ac", 8);
    ctx.restore();

    if (system === "defense") {
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.ellipse(458, 165, 417, 125, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#efa7d1aa";
      ctx.stroke();
      ctx.setLineDash([]);
    }
    callout(ctx, [[289, 136], [234, 85], [104, 85]], "PRIMARY HULL", "DECKS 01–09", habit);
    callout(ctx, [[728, 89], [769, 42], [885, 42]], "WARP NACELLES", "FIELD GRID / 02", drive);
    callout(ctx, [[577, 227], [614, 266], [735, 266]], "REACTION CHAMBER", "DECK 12 / EPS", drive);
    callout(ctx, [[198, 184], [146, 234], [55, 234]], "DEFLECTOR ARRAY", "EMITTER GRID / 01", defense);

    for (let i = 0; i <= 12; i++) {
      const x = 43 + i * 70;
      path(ctx, [[x, 282], [x, 292]], "#b37a98");
      text(ctx, String(i * 25).padStart(3, "0"), x - 2, 302, "#a67e9a", 8);
    }
    text(ctx, "A / STARBOARD ELEVATION", 44, 325, amber, 10);
    text(ctx, "B / FORWARD ELEVATION", 633, 325, lilac, 10);
    miniature(ctx, 748, 366, lilac);
    path(ctx, [[518, 319], [518, 393]], "#825974");
    text(ctx, "HULL LENGTH", 45, 354, "#c094af");
    text(ctx, "312.8 M", 149, 354, amber, 11);
    text(ctx, "DECKS", 45, 378, "#c094af");
    text(ctx, "14", 149, 378, amber, 11);
    text(ctx, "PRIMARY HULL", 252, 354, "#c094af");
    text(ctx, "INTREPID TYPE", 367, 354, lilac, 10);
    text(ctx, "CREW COMPLEMENT", 252, 378, "#c094af");
    text(ctx, "146", 367, 378, lilac, 11);
    path(ctx, [[43, 396], [883, 396]], "#674058");
    ctx.restore();
  };
}

function bridgeReactor(ctx: CanvasRenderingContext2D, w: number, h: number, boosted: boolean) {
  const x = w*.25, y = h*.44, half = h*.255, r = Math.min(h*.095,w*.065);
  const active = boosted ? "#ffbe80" : "#c2a4dd";
  ctx.save();
  ctx.translate(x,y);
  for (const sign of [-1,1]) {
    const side = sign * r * .91;
    path(ctx, [[side,-half],[side,-half*.22],[side*1.42,-r*.14],[side*1.42,r*.14],[side,half*.22],[side,half]], "#c58d78", 2);
    path(ctx, [[side*.78,-half*.95],[side*.78,half*.95]], "#a699b5", 2);
    ctx.fillStyle = "#7d6276";
    ctx.fillRect(side-3, -half, 6, half*.22);
    ctx.fillRect(side-3, half*.78, 6, half*.22);
  }
  for (let n=-7;n<=7;n++) {
    if(n===0) continue;
    const row=n*half/7.5, span=(.74-Math.abs(n)*.015)*r;
    ctx.fillStyle="#49394e";
    ctx.fillRect(-span,row-half*.043,span*2,half*.09);
    ctx.fillStyle=active;
    ctx.fillRect(-span,row-half*.043,span*2,2);
    for(let j=0;j<8;j++) {
      ctx.fillStyle=(j+n+8)%4===0 ? "#f6d19b" : "#b398ba";
      ctx.fillRect(-span+2+j*span/4,row,span*.14,half*.035);
    }
  }
  const chamber = new Path2D();
  chamber.moveTo(-r*1.35,0);chamber.lineTo(-r*.64,-r*.29);chamber.lineTo(r*.64,-r*.29);
  chamber.lineTo(r*1.35,0);chamber.lineTo(r*.64,r*.29);chamber.lineTo(-r*.64,r*.29);chamber.closePath();
  ctx.fillStyle="#3b2534";ctx.fill(chamber);ctx.strokeStyle=active;ctx.stroke(chamber);
  for(const scale of [1,.65,.32]) ring(ctx,0,0,r*.22*scale,active);
  ctx.restore();
  text(ctx,"AXIAL SECTION",17,42,lilac,10);
  path(ctx,[[17,y],[x-r*1.4,y]],"#c99a79");
  text(ctx,"INTERMIX",17,y-7,amber,10);
}

function reactorSection(ctx: CanvasRenderingContext2D, w: number, h: number, energy: string) {
  const cx = w * .24;
  const cy = h * .44;
  const radius = Math.min(w * .068, h * .12);
  const height = h * .53;
  ctx.save();
  ctx.translate(cx, cy);
  const gradient = ctx.createLinearGradient(-radius, 0, radius, 0);
  gradient.addColorStop(0, "#23172c");
  gradient.addColorStop(.32, "#775484");
  gradient.addColorStop(.5, energy);
  gradient.addColorStop(.65, "#785985");
  gradient.addColorStop(1, "#201628");
  ctx.fillStyle = gradient;
  ctx.fillRect(-radius * .62, -height / 2, radius * 1.24, height);
  for (let i = 0; i <= 16; i++) {
    const y = -height / 2 + height * i / 16;
    const collar = i === 8 ? 1.4 : 1 - Math.abs(i - 8) / 55;
    ctx.beginPath();
    ctx.ellipse(0, y, radius * collar, radius * .18, 0, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? "#463048" : "#1d1524";
    ctx.fill();
    ctx.strokeStyle = i % 2 ? "#b88cb9" : energy;
    ctx.lineWidth = i === 8 ? 2.5 : 1;
    ctx.stroke();
  }
  const beam = ctx.createLinearGradient(-radius * .4, 0, radius * .4, 0);
  beam.addColorStop(0, "#120d2100");
  beam.addColorStop(.33, energy + "68");
  beam.addColorStop(.5, "#fff0ff");
  beam.addColorStop(.67, energy + "68");
  beam.addColorStop(1, "#120d2100");
  ctx.fillStyle = beam;
  ctx.fillRect(-radius * .4, -height * .48, radius * .8, height * .96);
  for (let i = 1; i < 16; i++) {
    const y = -height / 2 + height * i / 16;
    path(ctx, [[-radius * .23, y], [0, y + radius * .06], [radius * .23, y]], "#452741", 2);
  }
  const chamberGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * .72);
  chamberGlow.addColorStop(0, "#fff3dd");
  chamberGlow.addColorStop(.16, energy);
  chamberGlow.addColorStop(1, "#db89fb00");
  ctx.fillStyle = chamberGlow;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
  for (const side of [-1, 1]) {
    path(ctx, [[side * radius * .84, -height * .46], [side * radius * .95, -height * .09], [side * radius * 1.32, 0], [side * radius * .95, height * .09], [side * radius * .84, height * .46]], "#e9b492", 1.4);
  }
  ctx.restore();
  text(ctx, "AXIAL SECTION", 17, 42, lilac, 10);
  text(ctx, "INTERMIX", 17, cy - 7, amber, 9);
  path(ctx, [[17,cy],[cx - radius * 1.4, cy]], "#ffbd8577");
}

export function drawWaveform(boosted: boolean, appearance: "classic" | "bridge" = "classic"): InstrumentPainter {
  return (ctx, w, h) => {
    const bridge = appearance === "bridge";
    if (bridge) {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);
    } else {
      guideGrid(ctx, w, h);
    }
    const dualView = w >= 510;
    const ox = w * (dualView ? .69 : .5);
    const oy = h * .44;
    const r = Math.min(w * .205, h * .33);
    const energy = boosted ? "#ffc280" : "#e5a4ff";
    if (!bridge) {
      const ringGlow = ctx.createRadialGradient(ox, oy, 2, ox, oy, r * 1.7);
      ringGlow.addColorStop(0, boosted ? "#763822" : "#491d64");
      ringGlow.addColorStop(.7, boosted ? "#342024" : "#2b1637");
      ringGlow.addColorStop(1, "#0d081200");
      ctx.fillStyle = ringGlow; ctx.fillRect(0, 0, w, h);
    }
    for (let i = 1; i <= 6; i++) ring(ctx, ox, oy, r * i / 6, "#c397dd64");
    for (let i = 0; i < 60; i++) {
      const a = i / 60 * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      path(ctx, [[ox + r * c, oy + r * s], [ox + (r + (i % 5 === 0 ? 11 : 4)) * c, oy + (r + (i % 5 === 0 ? 11 : 4)) * s]], "#bd96f8a8");
    }
    if (bridge) {
      // Twelve phase banks surround the transverse field. Auxiliary feed energizes eleven.
      const banks = boosted ? 11 : 9;
      for (let i = 0; i < 12; i++) {
        const start = i * Math.PI / 6 - Math.PI / 2;
        ctx.beginPath();
        ctx.arc(ox, oy, r * 1.14, start + .025, start + Math.PI / 6 - .025);
        ctx.lineWidth = boosted ? 6 : 4;
        ctx.strokeStyle = i < banks ? energy : "#443447";
        ctx.stroke();
      }
      text(ctx, banks + " / 12 BANKS", w - 93, h - 17, energy, 10);
    }
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse(ox, oy, r * .88, r * .24, i * Math.PI / 8, 0, Math.PI * 2);
      ctx.strokeStyle = i % 2 ? "#a192f59b" : energy;
      ctx.lineWidth = i % 2 ? 1 : 1.4;
      ctx.stroke();
    }

    if (bridge) {
      ctx.fillStyle = energy;
      ctx.fillRect(ox - 3, oy - 3, 6, 6);
    } else {
      const core = ctx.createRadialGradient(ox, oy, 0, ox, oy, r * .4);
      core.addColorStop(0, "#fff1e4");
      core.addColorStop(.12, energy);
      core.addColorStop(1, "#fd9bff00");
      ctx.fillStyle = core;
      ctx.beginPath(); ctx.arc(ox, oy, r * .43, 0, Math.PI * 2); ctx.fill();
    }

    if (dualView) {
      if (bridge) bridgeReactor(ctx, w, h, boosted);
      else reactorSection(ctx, w, h, energy);
      path(ctx, [[w * .43, 24], [w * .43, h * .74]], "#98709b55");
    }
    const margin = 18;
    const channelY = h * .84;
    path(ctx, [[margin, channelY], [w - margin, channelY]], "#c58dbf78");
    for (const [index, color] of [energy, blue, orchid].entries()) {
      const wave = Array.from({ length: 165 }, (_, i) => {
        const progress = i / 164;
        const envelope = (Math.sin(progress * 2.1 + .3) + .5) * (boosted ? 12 : 9);
        const signal = Math.sin(i * ((index + 1) * .047 + .21) + index) + Math.cos(i * .59) * .2;
        return [margin + progress * (w - margin * 2), channelY + index * 7 + signal * envelope];
      });
      path(ctx, wave, color, 1.2);
    }
    const font = w > 450 ? 10 : 8;
    text(ctx, "PLASMA REACTION", 17, 26, energy, font);
    if (dualView) text(ctx, "TRANSVERSE FIELD", w * .46, 26, lilac, font);
    else text(ctx, "TRANSVERSE FIELD", 17, 42, lilac, font);
    text(ctx, boosted ? "AUXILIARY FEED / ON" : "PRIMARY FEED / ON", w - (w > 450 ? 131 : 107), 26, energy, font);
    text(ctx, "FIELD HARMONICS", margin, h - 17, "#d6a6cb", font);
  };
}

export function drawSignalTrace(mode: "plasma" | "subspace", emphasis: boolean): InstrumentPainter {
  return (ctx, w, h) => {
    ctx.fillStyle = "#100b16";
    ctx.fillRect(0, 0, w, h);
    const left = 10;
    const right = w - 15;
    const top = 8;
    const bottom = h - 22;
    for (let i = 0; i <= 6; i++) {
      const x = left + (right - left) * i / 6;
      path(ctx, [[x, top], [x, bottom]], "#815c803b");
    }
    for (let y = top; y <= bottom; y += 9) path(ctx, [[left, y], [right, y]], "#815c803b");
    const color = mode === "plasma" ? emphasis ? amber : lilac : blue;
    const wave = Array.from({ length: 96 }, (_, i) => {
      const t = i / 95;
      const amplitude = mode === "plasma"
        ? (.32 + t * .25) * (emphasis ? 1.27 : 1)
        : Math.exp(-Math.pow((t - .59) * 5, 2)) * .7;
      const signal = Math.sin(t * (mode === "plasma" ? 35 : 52)) + .18 * Math.cos(t * 116);
      return [left + (right - left) * t, (top + bottom) / 2 + (bottom - top) * .5 * amplitude * signal];
    });
    path(ctx, wave, color, 1.2);
    text(ctx, mode === "plasma" ? "CORE / PHASE" : "RETURN / AMPLITUDE", left, h - 7, color, 8);
    text(ctx, mode === "plasma" ? "SAMPLE 04" : "ARRAY 02", w - 61, h - 7, "#c294ae", 8);
  };
}

/** Flat backlit side elevation with individually drawn compartments and EPS conduits. */
export function drawDeckDisplay(system: ShipSystem): InstrumentPainter {
  return (ctx, width, height) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);
    const scale = Math.min(width / 905, height / 365);
    ctx.save();
    ctx.translate((width - 905 * scale) / 2, (height - 365 * scale) / 2 - 12 * scale);
    ctx.scale(scale, scale);
    const hull = system === "habitation" ? "#ffffb2" : "#ffcc83";
    const engine = system === "propulsion" ? "#fff3ac" : "#baadf5";
    const field = system === "defense" ? "#fff3ac" : "#dd9988";

    function section(shape: string, color: string, compartments = false) {
      const outline = new Path2D(shape);
      ctx.fillStyle = "#080708";
      ctx.fill(outline);
      if (compartments) {
        ctx.save();
        ctx.clip(outline);
        for (let deck = 0; deck < 14; deck++) {
          const y = 101 + deck * 11.2;
          const offset = (deck % 3) * 8;
          for (let bay = 0; bay < 35; bay++) {
            const x = 31 + offset + bay * 23;
            const utility = (bay + deck * 2) % 7 === 0;
            ctx.fillStyle = utility ? "#9e86ac" : "#684b38";
            ctx.fillRect(x, y + 2, utility ? 12 : 16, 5.5);
            ctx.fillStyle = utility ? "#dbc4f6" : color;
            ctx.fillRect(x, y + 7.5, utility ? 12 : 16, 1);
            ctx.fillRect(x + 18, y + 2, 1, 7);
          }
          path(ctx, [[24, y + 10], [865, y + 10]], color, .9);
        }
        ctx.restore();
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.stroke(outline);
    }

    section(fin, engine);
    for (let i = 0; i < 4; i++) path(ctx, [[551 + i * 6,177],[613 + i * 6,116]], engine, 1);
    section(lower, hull, true);
    section(spine, hull, true);
    section(nacelle, engine);
    const coils = new Path2D(nacelle);
    ctx.save(); ctx.clip(coils);
    for (let i = 0; i < 35; i++) {
      const x = 497 + i * 10;
      const y = 84 - Math.max(0, x - 725) * .15;
      ctx.fillStyle = i % 5 === 0 ? "#ffcd87" : "#a59cdd";
      ctx.fillRect(x, y, 6, 16);
      ctx.fillStyle = "#545080";
      ctx.fillRect(x, y + 18, 6, 4);
    }
    ctx.restore();
    section(saucer, hull, true);
    section(crown + " Z", hull);
    path(ctx, [[82,170],[180,174],[339,174],[407,185],[465,192],[550,206],[583,206]], field, 2.6);
    path(ctx, [[337,174],[370,156],[437,154]], "#e0ad73", 1.5);
    ctx.fillStyle = "#000"; ctx.fillRect(563,191,32,41);
    ctx.strokeStyle = engine; ctx.strokeRect(563,191,32,41);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? engine : "#b87766";
      ctx.fillRect(568,195+i*4.5,22,2.4);
    }
    if (system === "defense") {
      ctx.beginPath(); ctx.ellipse(450,163,423,116,-.05,0,2*Math.PI);
      ctx.setLineDash([9,5]); ctx.strokeStyle = field; ctx.stroke(); ctx.setLineDash([]);
    }
    if (width < 510) {
      ctx.restore();
      const inset = 12;
      text(ctx, "STARBOARD SECTION", inset, 24, hull, 10);
      text(ctx, "14 DECKS", width - 58, 24, hull, 9);
      const detail = {
        overview: "OVERALL LENGTH   312.8 M",
        defense: "DEFLECTORS   /   PRIMARY GRID",
        habitation: "HABITATION   /   DECKS 04–09",
        propulsion: "INTERMIX CHAMBER   /   DECK 12",
      }[system];
      path(ctx, [[inset, height - 34], [width - inset, height - 34]], "#856b51");
      text(ctx, detail, inset, height - 16, system === "propulsion" ? engine : hull, 10);
      return;
    }
    callout(ctx, [[273,132],[221,78],[61,78]], "HABITATION", "DECKS 04–09", hull);
    callout(ctx, [[731,86],[770,44],[867,44]], "WARP COILS", "PORT / STBD", engine);
    callout(ctx, [[578,219],[636,268],[806,268]], "INTERMIX CHAMBER", "DECK 12", engine);
    callout(ctx, [[182,176],[123,234],[38,234]], "DEFLECTORS", "PRIMARY GRID", field);
    path(ctx, [[38,286],[865,286]], "#856b51");
    for(let i=0;i<=12;i++) {
      const x=38+i*68;
      path(ctx, [[x,282],[x,291]], hull);
      if(i%2===0) text(ctx,String(i*25),x,303,hull,9);
    }
    text(ctx, "STARBOARD SECTION", 39, 331, hull, 12);
    text(ctx, "312.8 M  /  14 DECKS", 39, 351, "#bd9b82", 10);
    text(ctx, "FORWARD", 520, 339, engine, 11);
    miniature(ctx, 745, 338, engine);
    ctx.restore();
  };
}

/** Side elevation with a clipped horizontal section at the selected deck. */
export function drawDeckLocator(deck: 1 | 4 | 12): InstrumentPainter {
  return (ctx, width, height) => {
    ctx.fillStyle = "#060508";
    ctx.fillRect(0,0,width,height);
    const scale = Math.min((width-12)/838,(height-10)/215);
    ctx.save();
    ctx.translate((width-900*scale)/2,(height-320*scale)/2);
    ctx.scale(scale,scale);
    const y=deck===1?108:deck===4?142:223;
    for (const shape of [fin,lower,spine,nacelle,saucer,crown+" Z"]) {
      const outline = new Path2D(shape);
      ctx.fillStyle="#3c2e40";ctx.fill(outline);
      ctx.save();ctx.clip(outline);
      for(let row=102;row<265;row+=11.2) path(ctx,[[35,row],[855,row]],"#987e93",2);
      ctx.fillStyle=amber;ctx.fillRect(38,y-4,812,8);ctx.restore();
      ctx.strokeStyle="#c3a3c0";ctx.lineWidth=2.5;ctx.stroke(outline);
    }
    ctx.setLineDash([8,9]);path(ctx,[[38,y],[855,y]],amber,2);ctx.setLineDash([]);
    ctx.restore();
  };
}
