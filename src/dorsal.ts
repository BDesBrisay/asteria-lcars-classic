import type { InstrumentPainter } from "./components/lcars-classic/instrument.js";
import type { ShipSystem } from "./schematic.js";

/** Orthographic dorsal systems plate. Geometry uses ship-local coordinates, bow pointing left. */
export function drawDorsal(system: ShipSystem): InstrumentPainter {
  return (ctx, w, h) => {
    const compact = w < 510;
    const scale = Math.min((w - (compact ? 8 : 32)) / 840, (h - (compact ? 14 : 6)) / (compact ? 278 : 321));
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate((w - 840 * scale) / 2, h / 2);
    ctx.scale(scale, scale);
    const gold = system === "habitation" ? "#fff2a7" : "#ffc787";
    const coil = system === "propulsion" ? "#ffe3a2" : "#baadf2";
    const field = system === "defense" ? "#ffdaa1" : "#d38c79";
    const hull = "#17100d";
    function part(d: string, fill: string, stroke: string, weight = 1.5) {
      const shape = new Path2D(d);
      ctx.fillStyle = fill;
      ctx.fill(shape);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = weight;
      ctx.stroke(shape);
      return shape;
    }
    function line(x: number, y: number, endX: number, endY: number, color: string, weight = 1) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(endX, endY);
      ctx.strokeStyle = color; ctx.lineWidth = weight; ctx.stroke();
    }
    function ellipse(x: number, y: number, rx: number, ry: number, color: string, weight = 1) {
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
      ctx.strokeStyle = color; ctx.lineWidth = weight; ctx.stroke();
    }
    // The centerline, pylon roots and coil spacing share a single drawing scale.
    ctx.setLineDash([5, 7]);
    line(6, 0, 828, 0, "#8e705c");
    ctx.setLineDash([]);
    for (const sign of [-1, 1]) {
      ctx.save();
      ctx.scale(1, sign);
      part("M350 12 C434 22 478 42 552 83 L588 107 L546 115 L426 73 Q370 55 328 49 Z", "#211922", coil);
      for (let i = 0; i < 3; i++) {
        const offset = i * 6;
        line(398, 39 + offset, 553, 100 + offset, i === 1 ? "#b292a6" : "#66576c", 1.5);
      }
      const nacelle = part("M440 104 Q448 89 480 86 L658 86 L748 99 Q782 105 798 117 L789 129 L687 137 L507 137 Q461 135 440 118 Z", "#211b2c", coil, 2.3);
      ctx.save(); ctx.clip(nacelle);
      for (let i = 0; i < 36; i++) {
        const x = 478 + i * 8;
        const bevel = Math.max(0, (x - 651) * .12);
        part(`M${x} ${96 + bevel} l5 0 -4 22 -5 0 Z`, i % 5 === 0 ? "#ffe2a3" : coil, "#312838", .5);
        ctx.fillStyle = "#66546d"; ctx.fillRect(x - 2, 125, 5, 5);
      }
      for (let i = 0; i < 5; i++) line(449 + i * 5, 97, 447 + i * 4, 126, field, 2.2);
      ctx.restore();
      line(511, 132, 689, 132, coil);
      ctx.restore();
    }
    part("M210 -42 Q315 -72 398 -50 Q461 -31 527 -27 L627 -22 Q668 -17 697 0 Q668 17 627 22 L527 27 Q461 31 398 50 Q315 72 210 42 Z", hull, gold, 2);
    for (const sign of [-1, 1]) {
      ctx.save(); ctx.scale(1, sign);
      for (let i = 0; i < 4; i++) {
        const y = 9 + i * 5;
        part(`M294 ${y + 9} Q379 ${y + 30} 470 ${y + 1} L622 ${y * .65} L484 ${y + 5} Q379 ${y + 35} 294 ${y + 13} Z`, "#4d3935", "#a68364", .7);
      }
      for (let x = 463; x < 633; x += 12) line(x, 8, x + 4, 18, "#d1a17c");
      ctx.restore();
    }
    // Alternating compartment sectors form a continuous pressure hull.
    const cx = 239, rx = 195, ry = 120;
    ctx.save();
    ctx.translate(cx, 0);
    ctx.scale(rx, ry);
    for (let band = 0; band < 7; band++) {
      const outer = .98 - band * .095, inner = outer - .078, count = band < 3 ? 52 : 36;
      for (let k = 0; k < count; k++) {
        const a = (k + (band % 2) * .5) * 2 * Math.PI / count, b = a + 2 * Math.PI / count - .016;
        ctx.beginPath(); ctx.arc(0, 0, outer, a, b); ctx.arc(0, 0, inner, b, a, true); ctx.closePath();
        const bay = (k + band * 3) % 11;
        ctx.fillStyle = bay === 0 ? "#d8ada3" : bay < 3 ? "#a47755" : band % 2 ? "#70513d" : "#4d392f";
        if (system === "habitation" && band % 2 === 0) ctx.fillStyle = bay < 5 ? "#f5c782" : "#a57d56";
        ctx.fill();
      }
    }
    ctx.restore();
    for (const size of [1, .978, .86, .675, .42]) ellipse(cx, 0, rx * size, ry * size, gold, size === 1 ? 2.5 : .8);
    for (const sign of [-1, 1]) {
      ctx.save(); ctx.scale(1, sign);
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.ellipse(cx, 0, rx + 3, ry + 3, 0, .28 + i * .76, .67 + i * .76);
        ctx.strokeStyle = field; ctx.lineWidth = system === "defense" ? 5 : 2.4; ctx.stroke();
      }
      ctx.restore();
    }
    part("M156 0 Q170 -25 224 -33 Q288 -36 341 -16 L431 -6 L466 0 L431 6 L341 16 Q288 36 224 33 Q170 25 156 0 Z", "#291d18", gold);
    for (const r of [1, .75, .46]) ellipse(235, 0, 47 * r, 21 * r, gold, 1.2);
    ctx.fillStyle = gold; ctx.fillRect(224, -3, 17, 6);
    for (let x = 323; x < 415; x += 10) line(x, -6, x, 6, "#bb8c6b", 3);
    if (!compact) {
      function leader(x: number, y: number, knee: number, top: number, end: number, label: string, color: string) {
        line(x, y, knee, top, color); line(knee, top, end, top, color);
        ctx.fillStyle = color; ctx.fillRect(x - 2, y - 2, 4, 4);
        ctx.font = '600 13px "Barlow Condensed", sans-serif';
        ctx.textAlign = end < knee ? "left" : "right"; ctx.fillText(label, end, top - 5); ctx.textAlign = "left";
      }
      leader(153, -81, 113, -135, 22, "SAUCER ARRAY", gold);
      leader(241, 17, 177, 139, 34, "COMMAND DECK", gold);
      leader(610, -103, 641, -148, 794, "WARP FIELD COILS", coil);
      leader(610, 17, 691, 50, 797, "IMPULSE DRIVE", field);
    }
    ctx.restore();
  };
}
