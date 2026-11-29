import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Slider = forwardRef<HTMLInputElement, Omit<ComponentPropsWithoutRef<"input">, "type">>(
  function Slider({ className, ...props }, ref) {
    return <input {...props} type="range" ref={ref} className={classes("au-slider", className)} />;
  },
);
