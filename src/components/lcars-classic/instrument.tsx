"use client";

import { useEffect, useRef, useState } from "react";
import { ConsoleDialog } from "./controls.js";
import { LcarsButton } from "./primitives.js";
import type { ReactNode } from "react";

export type InstrumentPainter = (context: CanvasRenderingContext2D, width: number, height: number) => void;

export function Instrument({ label, draw, overlay }: {
  label: string; draw: InstrumentPainter; overlay?: ReactNode;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    function paint() {
      if (!canvas || !context) return;
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      draw(context, width, height);
    }
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    paint();
    let mounted = true;
    void document.fonts?.ready.then(() => { if (mounted) paint(); });
    return () => { mounted = false; observer.disconnect(); };
  }, [draw]);
  return <div className="lcars-classic-instrument">
    <canvas ref={ref} role="img" aria-label={label} />
    {overlay}
  </div>;
}


export function InstrumentInspector({ title, description, draw, appearance }: {
  title: string; description: string; draw: InstrumentPainter; appearance?: "classic" | "bridge";
}) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  return <>
    <LcarsButton className="lcars-classic-inspect-button" aria-label={"Inspect " + title}
      onClick={() => { setZoom(false); setOpen(true); }}>Inspect</LcarsButton>
    <ConsoleDialog title={title} description={description} open={open} onOpenChange={setOpen}
      appearance={appearance} size="instrument">
      <div className="lcars-classic-viewport" tabIndex={0} role="region" aria-label="Instrument viewport">
        <div className="lcars-classic-zoom-field" data-zoom={zoom}>
          <Instrument label={description} draw={draw} />
        </div>
      </div>
      <LcarsButton aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
        {zoom ? "Fit to view" : "Magnify 2×"}
      </LcarsButton>
    </ConsoleDialog>
  </>;
}
