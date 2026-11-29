import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import type { FieldVariant } from "../field-variant.js";
import { classes } from "./classes.js";

export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<"input"> & { variant?: FieldVariant }>(function Input(
  { className, variant = "rail", ...props },
  ref,
) {
  return <input {...props} ref={ref} data-entry-variant={variant} className={classes("au-input", className)} />;
});
