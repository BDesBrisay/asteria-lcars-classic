"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-toggle-group";
import { classes } from "./classes.js";

export const ToggleGroup = forwardRef<
  ComponentRef<typeof Primitive.Root>,
  ComponentPropsWithoutRef<typeof Primitive.Root>
>(function ToggleGroup(props, ref) {
  return (
    <Primitive.Root {...props} ref={ref} className={classes("au-toggle-group", props.className)} />
  );
});

export const ToggleGroupItem = forwardRef<
  ComponentRef<typeof Primitive.Item>,
  ComponentPropsWithoutRef<typeof Primitive.Item>
>(function ToggleGroupItem({ className, ...props }, ref) {
  return <Primitive.Item {...props} ref={ref} className={classes("au-toggle-item", className)} />;
});
