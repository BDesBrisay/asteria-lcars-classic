import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export type BadgeTone = "violet" | "amber" | "cyan" | "green" | "coral";
export const Badge = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"span"> & { tone?: BadgeTone }>(function Badge(
  { className, tone = "violet", ...props },
  ref,
) {
  return <span {...props} ref={ref} data-tone={tone} className={classes("au-badge", className)} />;
});
