"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-avatar";
import { classes } from "./classes.js";

export const Avatar = forwardRef<
  ComponentRef<typeof Primitive.Root>,
  ComponentPropsWithoutRef<typeof Primitive.Root>
>(function Avatar({ className, ...props }, ref) {
  return <Primitive.Root {...props} ref={ref} className={classes("au-avatar", className)} />;
});

export const AvatarImage = forwardRef<
  ComponentRef<typeof Primitive.Image>,
  ComponentPropsWithoutRef<typeof Primitive.Image>
>(function AvatarImage({ className, ...props }, ref) {
  return <Primitive.Image {...props} ref={ref} className={classes("au-avatar-image", className)} />;
});

export const AvatarFallback = forwardRef<
  ComponentRef<typeof Primitive.Fallback>,
  ComponentPropsWithoutRef<typeof Primitive.Fallback>
>(function AvatarFallback({ className, ...props }, ref) {
  return (
    <Primitive.Fallback {...props} ref={ref} className={classes("au-avatar-fallback", className)} />
  );
});
