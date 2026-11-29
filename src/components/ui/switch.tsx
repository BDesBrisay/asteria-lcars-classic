import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Switch = forwardRef<HTMLInputElement, Omit<ComponentPropsWithoutRef<"input">, "type">>(
  function Switch({ className, ...props }, ref) {
    return (
      <input
        {...props}
        type="checkbox"
        role="switch"
        ref={ref}
        className={classes("au-switch", className)}
      />
    );
  },
);
