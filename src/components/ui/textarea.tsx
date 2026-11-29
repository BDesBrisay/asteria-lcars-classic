import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import type { FieldVariant } from "../field-variant.js";
import { classes } from "./classes.js";

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentPropsWithoutRef<"textarea"> & { variant?: FieldVariant }>(
  function Textarea({ className, variant = "rail", ...props }, ref) {
    return <textarea {...props} ref={ref} data-entry-variant={variant} className={classes("au-input au-textarea", className)} />;
  },
);
