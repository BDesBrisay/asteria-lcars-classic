import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Progress = forwardRef<HTMLProgressElement, ComponentPropsWithoutRef<"progress">>(
  function Progress({ className, ...props }, ref) {
    return (
      <progress max={100} {...props} ref={ref} className={classes("au-progress", className)} />
    );
  },
);
