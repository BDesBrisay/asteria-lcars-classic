import type { ComponentProps, ReactNode } from "react";
import { Activity, CircleAlert, CircleCheck, Radio } from "lucide-react";

export type Tone = "amber" | "violet" | "cyan" | "green" | "coral";
type WithTone = { tone?: Tone };
const cx = (...values: Array<string | undefined>) => values.filter(Boolean).join(" ");

export function LcarsSurface({ className, appearance = "bridge", ...props }: ComponentProps<"div"> & { appearance?: "classic" | "bridge" }) {
  return <div {...props} data-lcars-classic data-appearance={appearance} className={cx("lcars-classic-surface", className)} />;
}

export function LcarsButton({
  tone = "amber", variant = "outline", className, type = "button", ...props
}: ComponentProps<"button"> & WithTone & { variant?: "outline" | "solid" | "ghost" }) {
  return <button {...props} type={type} data-tone={tone} data-variant={variant} className={cx("lcars-classic-button", className)} />;
}

export function ReadoutGrid({ children, className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={cx("lcars-classic-readout-grid", className)}>{children}</div>;
}

export function StatusBand({ label, children, tone = "green" }: WithTone & {
  label: string; children: ReactNode;
}) {
  return <div role="status" className="lcars-classic-status-band" data-tone={tone}>
    <i aria-hidden="true" />
    <div><span>{label}</span><strong>{children}</strong></div>
  </div>;
}

export function StatusBadge({ tone = "green", children }: WithTone & { children: ReactNode }) {
  return <span className="lcars-classic-badge" data-tone={tone}><i aria-hidden="true" />{children}</span>;
}

export function Panel({
  title, code, actions, children, className, icon, tone = "violet",
}: WithTone & {
  title: ReactNode; code?: string; actions?: ReactNode; children: ReactNode; className?: string; icon?: ReactNode;
}) {
  return <section className={cx("lcars-classic-panel", className)} data-tone={tone}>
    <header className="lcars-classic-panel-header">
      <h2>{icon}<span>{title}</span>{code && <small>{code}</small>}</h2>
      {actions && <div className="lcars-classic-panel-actions">{actions}</div>}
    </header>
    {children}
  </section>;
}

export function Readout({ label, value, unit, detail, tone = "amber", icon }: WithTone & {
  label: string; value: ReactNode; unit?: string; detail?: ReactNode; icon?: ReactNode;
}) {
  return <div className="lcars-classic-readout" data-tone={tone}>
    <div className="lcars-classic-readout-label">{icon}{label}</div>
    <div className="lcars-classic-readout-value">{value}{unit && <small>{unit}</small>}</div>
    {detail && <div className="lcars-classic-readout-detail">{detail}</div>}
  </div>;
}

export function Meter({ label, value, tone = "cyan", reading }: WithTone & {
  label: string; value: number; reading?: string;
}) {
  const percent = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return <div className="lcars-classic-meter" data-tone={tone}>
    <div><span>{label}</span><strong>{reading ?? `${percent}%`}</strong></div>
    <div className="lcars-classic-meter-track" role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-valuetext={reading}>
      {Array.from({ length: 24 }, (_, index) => (
        <i key={index} data-filled={index < Math.round(percent * 24 / 100)} />
      ))}
    </div>
  </div>;
}

export type ConsoleEvent = {
  id: string; time: string; title: string; source: string; level: "info" | "success" | "warning" | "signal";
};
const eventStyles = {
  info: { tone: "violet", icon: Activity },
  success: { tone: "green", icon: CircleCheck },
  warning: { tone: "amber", icon: CircleAlert },
  signal: { tone: "cyan", icon: Radio },
} satisfies Record<ConsoleEvent["level"], { tone: Tone; icon: typeof Activity }>;

export function EventLog({ events }: { events: ConsoleEvent[] }) {
  return events.length ? <div className="lcars-classic-log-wrap">
    <table className="lcars-classic-log">
      <thead><tr><th scope="col">Time</th><th scope="col">Event</th><th scope="col">Source</th></tr></thead>
      <tbody>{events.map(event => {
        const { tone, icon: Icon } = eventStyles[event.level];
        return <tr key={event.id}>
          <td>{event.time}</td>
          <td><span className="lcars-classic-event" data-tone={tone}><Icon aria-hidden="true" />{event.title}</span></td>
          <td>{event.source}</td>
        </tr>;
      })}</tbody>
    </table>
  </div> : <p className="lcars-classic-empty">No recorded events.</p>;
}

export function DataTable({ columns, rows }: {
  columns: { key: string; label: string }[];
  rows: { id: string; cells: Record<string, ReactNode> }[];
}) {
  return rows.length ? <div className="lcars-classic-log-wrap">
    <table className="lcars-classic-log lcars-classic-data-table">
      <thead><tr>{columns.map(column => <th scope="col" key={column.key}>{column.label}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row.id}>{columns.map(column => (
        <td key={column.key}>{row.cells[column.key]}</td>
      ))}</tr>)}</tbody>
    </table>
  </div> : <p className="lcars-classic-empty">No records in this view.</p>;
}
