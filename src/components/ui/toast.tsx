"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-toast";
import { classes } from "./classes.js";

export const ToastProvider = Primitive.Provider;

export const Toast = forwardRef<
  ComponentRef<typeof Primitive.Root>,
  ComponentPropsWithoutRef<typeof Primitive.Root>
>(function Toast({ className, ...props }, ref) {
  return <Primitive.Root {...props} ref={ref} className={classes("au-toast", className)} />;
});

export const ToastTitle = forwardRef<
  ComponentRef<typeof Primitive.Title>,
  ComponentPropsWithoutRef<typeof Primitive.Title>
>(function ToastTitle({ className, ...props }, ref) {
  return <Primitive.Title {...props} ref={ref} className={classes("au-toast-title", className)} />;
});

export const ToastDescription = forwardRef<
  ComponentRef<typeof Primitive.Description>,
  ComponentPropsWithoutRef<typeof Primitive.Description>
>(function ToastDescription({ className, ...props }, ref) {
  return (
    <Primitive.Description {...props} ref={ref} className={classes("au-description", className)} />
  );
});

export const ToastClose = forwardRef<
  ComponentRef<typeof Primitive.Close>,
  ComponentPropsWithoutRef<typeof Primitive.Close>
>(function ToastClose({ className, ...props }, ref) {
  return <Primitive.Close {...props} ref={ref} className={classes("au-toast-close", className)} />;
});

export const ToastAction = forwardRef<
  ComponentRef<typeof Primitive.Action>,
  ComponentPropsWithoutRef<typeof Primitive.Action>
>(function ToastAction({ className, ...props }, ref) {
  return (
    <Primitive.Action {...props} ref={ref} className={classes("au-toast-action", className)} />
  );
});

export const ToastViewport = forwardRef<
  ComponentRef<typeof Primitive.Viewport>,
  ComponentPropsWithoutRef<typeof Primitive.Viewport>
>(function ToastViewport({ className, ...props }, ref) {
  return (
    <Primitive.Viewport {...props} ref={ref} className={classes("au-toast-viewport", className)} />
  );
});
