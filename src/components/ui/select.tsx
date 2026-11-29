import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Select = forwardRef<HTMLSelectElement, ComponentPropsWithoutRef<"select">>(
  function Select({ className, ...props }, ref) {
    return <select {...props} ref={ref} className={classes("au-input au-select", className)} />;
  },
);
