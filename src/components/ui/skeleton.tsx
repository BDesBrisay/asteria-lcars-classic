import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Skeleton = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function Skeleton({ className, ...props }, ref) {
    return (
      <div aria-hidden={true} {...props} ref={ref} className={classes("au-skeleton", className)} />
    );
  },
);
