import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Field = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(function Field(
  { className, ...props },
  ref,
) {
  return <div {...props} ref={ref} className={classes("au-field", className)} />;
});

export const FieldDescription = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  function FieldDescription({ className, ...props }, ref) {
    return <p {...props} ref={ref} className={classes("au-description", className)} />;
  },
);

export const FieldError = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  function FieldError({ className, ...props }, ref) {
    return <p role="alert" {...props} ref={ref} className={classes("au-error", className)} />;
  },
);
