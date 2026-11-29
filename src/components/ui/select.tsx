import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import type { FieldVariant } from "../field-variant.js";
import { classes } from "./classes.js";

export const Select = forwardRef<HTMLSelectElement, ComponentPropsWithoutRef<"select"> & { variant?: FieldVariant }>(
  function Select({ className, variant = "rail", ...props }, ref) {
    return <select {...props} ref={ref} data-entry-variant={variant} className={classes("au-input au-select", className)} />;
  },
);
