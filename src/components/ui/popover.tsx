"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-popover";
import { classes } from "./classes.js";

export const Popover = Primitive.Root;
export const PopoverTrigger = Primitive.Trigger;
export const PopoverClose = Primitive.Close;

export const PopoverContent = forwardRef<
  ComponentRef<typeof Primitive.Content>,
  ComponentPropsWithoutRef<typeof Primitive.Content> & {
    container?: ComponentPropsWithoutRef<typeof Primitive.Portal>["container"];
  }
>(function PopoverContent({ className, container, ...props }, ref) {
  return (
    <Primitive.Portal container={container}>
      <Primitive.Content
        sideOffset={6}
        collisionPadding={10}
        {...props}
        ref={ref}
        className={classes("au-popup au-popover", className)}
      />
    </Primitive.Portal>
  );
});
