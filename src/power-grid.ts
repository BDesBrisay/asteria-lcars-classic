import type { InstrumentPainter } from "./components/lcars-classic/instrument.js";

/** Functional EPS bus diagram. Supply topology and terminal readings follow feed state. */
export function drawPowerGrid(auxiliary: boolean): InstrumentPainter {
  return (ctx, w, h) => {
    ctx.fillStyle = "#050407"; ctx.fillRect(0, 0, w, h);
    const narrow = w < 500;
    const sx = w / 700, sy = h / 350;
    const primary = "#c1a4d3", aux = "#ffc484", dim = "#69556c", cyan = "#a9b7ec";
    function line(points: number[][], color: string, weight: number) {
      ctx.beginPath();
      points.forEach(([x, y], i) => i ? ctx.lineTo(x * sx, y * sy) : ctx.moveTo(x * sx, y * sy));
      ctx.lineWidth = weight; ctx.strokeStyle = color; ctx.stroke();
    }
    function text(value: string, x: number, y: number, size: number, color: string) {
      ctx.fillStyle = color; ctx.font = '500 ' + Math.max(narrow ? 10 : 12, size * sx) + 'px "Barlow Condensed", sans-serif';
      ctx.fillText(value, x * sx, y * sy);
    }
    function terminal(x: number, y: number, color: string) {
      ctx.fillStyle = "#08060b"; ctx.strokeStyle = color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x * sx, y * sy, Math.max(3, 6 * sx), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    for (let i = 14; i < 700; i += 21) for (let j = 16; j < 350; j += 21) {
      ctx.fillStyle = "#3b303d"; ctx.fillRect(i * sx, j * sy, 1, 1);
    }
    const feeds = [{ y: 103, label: "PRIMARY EPS", color: primary, active: true },
    { y: 241, label: "AUXILIARY EPS", color: aux, active: auxiliary }];
    for (const feed of feeds) {
      text(feed.label, 20, feed.y - 36, 19, feed.color);
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i === 4 ? dim : feed.active ? feed.color : "#594858";
        ctx.fillRect((21 + i * 16) * sx, (feed.y - 18) * sy, 12 * sx, 35 * sy);
      }
      ctx.setLineDash(feed.active ? [] : [5, 5]);
      line([[106, feed.y], [176, feed.y], [220, 175], [285, 175]], feed.active ? feed.color : dim, feed.active ? 3 : 1.5);
      ctx.setLineDash([]); terminal(106, feed.y, feed.color);
      text(feed.active ? "ONLINE" : "RESERVE", 20, feed.y + 39, 14, feed.color);
    }
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = [primary, aux, cyan][i]; ctx.lineWidth = i === 0 ? 3 : 1.5;
      ctx.beginPath(); ctx.ellipse(328 * sx, 175 * sy, (47 - i * 8) * sx, (47 - i * 8) * sy, 0, 0, Math.PI * 2); ctx.stroke();
    }
    text("EPS", 313, 181, 22, aux);
    text("TRANSFER BUS", 285, 255, 16, primary);
    for (const [index, load] of (auxiliary ? [94, 50, 90] : [79, 84, 72]).entries()) {
      const targetY = 73 + index * 100;
      const tone = [primary, aux, cyan][index];
      line([[376, 175], [411, 175], [450, targetY], [495, targetY]], tone, 2.4);
      terminal(495, targetY, tone);
      text(["WARP CORE", "AUX RESERVE", "COOLANT"][index], 518, targetY - 10, 17, tone);
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = i < Math.round(load * .12) ? tone : "#332a36";
        ctx.fillRect((518 + i * 10) * sx, (targetY + 2) * sy, 8 * sx, 9 * sy);
      }
      text(load + "%", 518, targetY + 35, 19, tone);
    }
  };
}
