"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-tooltip";
import { classes } from "./classes.js";

export const TooltipProvider = Primitive.Provider;
export const Tooltip = Primitive.Root;
export const TooltipTrigger = Primitive.Trigger;

export const TooltipContent = forwardRef<
  ComponentRef<typeof Primitive.Content>,
  ComponentPropsWithoutRef<typeof Primitive.Content> & {
    container?: ComponentPropsWithoutRef<typeof Primitive.Portal>["container"];
  }
>(function TooltipContent({ className, container, ...props }, ref) {
  return (
    <Primitive.Portal container={container}>
      <Primitive.Content
        sideOffset={6}
        collisionPadding={10}
        {...props}
        ref={ref}
        className={classes("au-tooltip", className)}
      />
    </Primitive.Portal>
  );
});
