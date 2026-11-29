import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const RadioGroup = forwardRef<HTMLFieldSetElement, ComponentPropsWithoutRef<"fieldset">>(
  function RadioGroup({ className, ...props }, ref) {
    return <fieldset {...props} ref={ref} className={classes("au-radio-group", className)} />;
  },
);

export const Radio = forwardRef<HTMLInputElement, Omit<ComponentPropsWithoutRef<"input">, "type">>(
  function Radio({ className, ...props }, ref) {
    return <input {...props} type="radio" ref={ref} className={classes("au-choice", className)} />;
  },
);
