"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-dialog";
import { classes } from "./classes.js";

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;

export const DialogContent = forwardRef<
  ComponentRef<typeof Primitive.Content>,
  ComponentPropsWithoutRef<typeof Primitive.Content> & {
    container?: ComponentPropsWithoutRef<typeof Primitive.Portal>["container"];
  }
>(function DialogContent({ className, container, ...props }, ref) {
  return (
    <Primitive.Portal container={container}>
      <Primitive.Overlay className="au-overlay" />
      <Primitive.Content {...props} ref={ref} className={classes("au-dialog", className)} />
    </Primitive.Portal>
  );
});

export const DialogTitle = forwardRef<
  ComponentRef<typeof Primitive.Title>,
  ComponentPropsWithoutRef<typeof Primitive.Title>
>(function DialogTitle({ className, ...props }, ref) {
  return <Primitive.Title {...props} ref={ref} className={classes("au-dialog-title", className)} />;
});

export const DialogDescription = forwardRef<
  ComponentRef<typeof Primitive.Description>,
  ComponentPropsWithoutRef<typeof Primitive.Description>
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <Primitive.Description {...props} ref={ref} className={classes("au-description", className)} />
  );
});
