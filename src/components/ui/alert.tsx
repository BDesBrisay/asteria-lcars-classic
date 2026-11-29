import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const AlertTitle = forwardRef<HTMLElement, ComponentPropsWithoutRef<"strong">>(
  function AlertTitle({ className, ...props }, ref) {
    return <strong {...props} ref={ref} className={classes("au-alert-title", className)} />;
  },
);

export const AlertDescription = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function AlertDescription({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={classes("au-alert-description", className)} />;
  },
);

export const Alert = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & { variant?: "info" | "success" | "warning" | "destructive" }
>(function Alert({ variant = "info", className, ...props }, ref) {
  return (
    <div {...props} ref={ref} data-variant={variant} className={classes("au-alert", className)} />
  );
});
