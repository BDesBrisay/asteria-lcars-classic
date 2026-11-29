"use client";

import { Instrument } from "./instrument.js";
import type { InstrumentPainter } from "./instrument.js";
import type { Tone } from "./primitives.js";

export type MapPoint = { id: string; label: string; x: number; y: number; tone?: Tone };

/** Positions are percentages in the same fixed-aspect drawing as the painter. */
export function InstrumentMap({ label, draw, points, value, onSelect, aspectRatio = 2 }: {
  label: string;
  draw: InstrumentPainter;
  points: ReadonlyArray<MapPoint>;
  value: string;
  onSelect: (id: string) => void;
  aspectRatio?: number;
}) {
  return <div className="lcars-classic-map" style={{ aspectRatio: Number.isFinite(aspectRatio) && aspectRatio > 0 ? aspectRatio : 2 }}>
    <Instrument label={label} draw={draw} />
    {points.map((point, index) => <button type="button" key={point.id}
      className="lcars-classic-map-point" data-tone={point.tone ?? "amber"}
      aria-label={String(index + 1).padStart(2, "0") + " " + point.label} aria-pressed={value === point.id} onClick={() => onSelect(point.id)}
      style={{ left: point.x + "%", top: point.y + "%" }}>
      <span>{String(index + 1).padStart(2, "0")}</span>
    </button>)}
  </div>;
}
