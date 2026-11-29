"use client";

import { useRef } from "react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { X } from "lucide-react";
import type { Tone } from "./primitives.js";
import { LcarsSurface } from "./primitives.js";

export const ConsoleTabs = Tabs.Root;
export const ConsoleTabContent = Tabs.Content;

export function ConsoleTabList({ className, ...props }: ComponentProps<typeof Tabs.List>) {
  return <Tabs.List className={["lcars-classic-tabs", className].filter(Boolean).join(" ")} {...props} />;
}

export function ConsoleTab({ className, ...props }: ComponentProps<typeof Tabs.Trigger>) {
  return <Tabs.Trigger className={["lcars-classic-tab", className].filter(Boolean).join(" ")} {...props} />;
}

export function ConsoleDialog({
  title, description, open, onOpenChange, children, appearance, size,
}: {
  size?: "standard" | "instrument";
  appearance?: ComponentProps<typeof LcarsSurface>["appearance"];
  title: string; description: string; open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode;
}) {
  const opener = useRef<HTMLElement | null>(null);
  return <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <LcarsSurface appearance={appearance} className="lcars-classic-dialog-surface">
        <Dialog.Overlay className="lcars-classic-dialog-overlay" />
        <Dialog.Content className="lcars-classic-dialog" data-size={size}
          onOpenAutoFocus={() => {
            opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={event => {
            if (opener.current?.isConnected) {
              event.preventDefault();
              opener.current.focus({ preventScroll: true });
            }
          }}>
          <div className="lcars-classic-dialog-header">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Close aria-label="Close dialog" className="lcars-classic-button" data-variant="ghost"><X size={19} /></Dialog.Close>
          </div>
          <Dialog.Description>{description}</Dialog.Description>
          {children}
        </Dialog.Content>
      </LcarsSurface>
    </Dialog.Portal>
  </Dialog.Root>;
}

export function LcarsSwitch({ label, checked, onCheckedChange, tone = "cyan", disabled, name }: {
  label: string; checked: boolean; onCheckedChange: (checked: boolean) => void;
  tone?: Tone; disabled?: boolean; name?: string;
}) {
  return <label className="lcars-classic-switch" data-tone={tone}>
    <input type="checkbox" role="switch" checked={checked} name={name} disabled={disabled}
      onChange={event => onCheckedChange(event.currentTarget.checked)} />
    <i aria-hidden="true" /><span>{label}</span>
  </label>;
}

export function LcarsRange({ label, value, onValueChange, min = 0, max = 100, step = 1,
  unit = "", tone = "amber", disabled, name }: {
  label: string; value: number; onValueChange: (value: number) => void;
  min?: number; max?: number; step?: number; unit?: string; tone?: Tone; disabled?: boolean; name?: string;
}) {
  const lower = Number.isFinite(min) ? min : 0;
  const upper = Number.isFinite(max) ? Math.max(lower, max) : Math.max(lower, 100);
  const bounded = Math.min(upper, Math.max(lower, Number.isFinite(value) ? value : lower));
  const increment = Number.isFinite(step) && step > 0 ? step : 1;
  // Match the native input even when the caller supplies an off-step value or maximum.
  const steps = Number(((upper - lower) / increment).toPrecision(15));
  const nearest = Math.min(Math.floor(steps), Math.round(Number(((bounded - lower) / increment).toPrecision(15))));
  const selected = Math.max(lower, Math.min(upper, Number((lower + nearest * increment).toPrecision(15))));
  const fill = upper > lower ? (selected - lower) / (upper - lower) * 100 : 0;
  return <label className="lcars-classic-range" data-tone={tone}
    style={{ "--lc-range-fill": fill + "%" } as CSSProperties}>
    <span>{label}<b aria-hidden="true">{selected}{unit}</b></span>
    <input type="range" name={name} min={lower} max={upper} step={increment} value={selected}
      disabled={disabled} aria-valuetext={unit ? selected + unit : undefined}
      onChange={event => onValueChange(event.currentTarget.valueAsNumber)} />
  </label>;
}
