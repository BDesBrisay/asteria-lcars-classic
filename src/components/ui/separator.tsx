import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Separator = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & {
    orientation?: "horizontal" | "vertical";
    decorative?: boolean;
  }
>(function Separator({ orientation = "horizontal", decorative = true, className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      data-orientation={orientation}
      className={classes("au-separator", className)}
    />
  );
});
