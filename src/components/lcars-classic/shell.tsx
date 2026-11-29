"use client";

import type { ReactNode } from "react";
import type { Tone } from "./primitives.js";

export type Station = { id: string; label: string; icon: ReactNode; tone?: Tone };

export function StationRail({ stations, active, onSelect, utility, footer }: {
  stations: Station[]; active: string; onSelect: (id: string) => void; utility?: ReactNode; footer?: ReactNode;
}) {
  return <aside className="lcars-classic-rail">
    <div className="lcars-classic-elbow" aria-hidden="true"><span /></div>
    <nav aria-label="Stations" className="lcars-classic-rail-nav">
      <span className="lcars-classic-rail-label">Stations</span>
      {stations.map(station => <button type="button" key={station.id}
        data-tone={station.tone ?? "amber"} aria-current={active === station.id ? "page" : undefined}
        onClick={() => onSelect(station.id)} className="lcars-classic-rail-button">
        {station.icon}<span>{station.label}</span><i aria-hidden="true" />
      </button>)}
    </nav>
    {utility && <div className="lcars-classic-rail-utility">{utility}</div>}
    {footer && <div className="lcars-classic-rail-footer">{footer}</div>}
  </aside>;
}

export function LcarsStrip({ segments, className }: {
  segments: { label?: string; tone: Tone; weight?: number }[]; className?: string;
}) {
  return <div className={["lcars-classic-strip", className].filter(Boolean).join(" ")}>
    {segments.map(({ label, tone, weight = 1 }, index) => (
      <span key={index} data-tone={tone} style={{ flexGrow: weight }} aria-hidden={label ? undefined : true}>{label}</span>
    ))}
  </div>;
}

export function ControlBank({ label, children }: { label: string; children: ReactNode }) {
  return <div role="group" aria-label={label} className="lcars-classic-bank">{children}</div>;
}

export function SystemTile({ label, code, active, tone = "amber", onSelect, disabled }: {
  label: string; code: string; active?: boolean; tone?: Tone; onSelect: () => void; disabled?: boolean;
}) {
  return <button type="button" className="lcars-classic-system-tile" disabled={disabled} data-tone={tone} aria-pressed={active} onClick={onSelect}>
    <small>{code}</small><span>{label}</span>
  </button>;
}

export function PulseMatrix({ channels, label }: {
  channels: { label: string; level: number; tone?: Tone }[]; label: string;
}) {
  const readings = channels.map(channel => ({
    ...channel, level: Number.isFinite(channel.level) ? Math.min(100, Math.max(0, channel.level)) : 0,
  }));
  return <div className="lcars-classic-pulse" role="img" aria-label={label + ": " + readings.map(channel => channel.label + " " + channel.level + "%").join(", ")}>
    {readings.map(channel => (
      <div key={channel.label} data-tone={channel.tone ?? "amber"} aria-hidden="true">
        <span>{channel.label}</span>
        <div>{Array.from({ length: 18 }, (_, index) => <i key={index} data-live={index < Math.round(channel.level / 100 * 18)} />)}</div>
        <strong>{channel.level}%</strong>
      </div>
    ))}
  </div>;
}

/** A two-tier LCARS header with a continuous lower return and aligned register values. */
export function RegisterHeader({ identifier, title, entries }: {
  identifier: string; title: string; entries: ReadonlyArray<{ label: string; value: string }>;
}) {
  return <header className="lcars-classic-register">
    <div className="lcars-classic-register-elbow"><span>{identifier}</span></div>
    <div className="lcars-classic-register-data">
      <strong>{title}</strong>
      <dl>{entries.map(entry => <div key={entry.label}><dt>{entry.label}</dt><dd>{entry.value}</dd></div>)}</dl>
    </div>
    <div className="lcars-classic-register-line" aria-hidden="true"><i /><i /><i /><i /></div>
  </header>;
}
