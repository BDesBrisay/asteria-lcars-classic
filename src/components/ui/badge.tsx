import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Badge = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"span">>(function Badge(
  { className, ...props },
  ref,
) {
  return <span {...props} ref={ref} className={classes("au-badge", className)} />;
});
