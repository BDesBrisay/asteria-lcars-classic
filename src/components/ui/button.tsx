import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { classes } from "./classes.js";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "default" | "lg" | "icon";
  asChild?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "default", size = "default", asChild, className, type, ...props },
  ref,
) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      {...props}
      ref={ref}
      type={asChild ? type : (type ?? "button")}
      data-variant={variant}
      data-size={size}
      className={classes("au-button", className)}
    />
  );
});
