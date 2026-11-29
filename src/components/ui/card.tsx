import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export type CardProps = ComponentPropsWithoutRef<"div"> & { variant?: "rail" | "outline" };

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, variant = "rail", ...props },
  ref,
) {
  return <div {...props} ref={ref} data-card-variant={variant} className={classes("au-card", className)} />;
});

export const CardHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CardHeader({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={classes("au-card-header", className)} />;
  },
);

export const CardTitle = forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<"h3">>(
  function CardTitle({ className, ...props }, ref) {
    return <h3 {...props} ref={ref} className={classes("au-card-title", className)} />;
  },
);

export const CardDescription = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  function CardDescription({ className, ...props }, ref) {
    return <p {...props} ref={ref} className={classes("au-card-description", className)} />;
  },
);

export const CardContent = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CardContent({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={classes("au-card-content", className)} />;
  },
);

export const CardFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CardFooter({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={classes("au-card-footer", className)} />;
  },
);
