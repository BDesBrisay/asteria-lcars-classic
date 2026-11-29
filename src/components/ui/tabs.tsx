"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-tabs";
import { classes } from "./classes.js";

export const Tabs = Primitive.Root;

export const TabsList = forwardRef<
  ComponentRef<typeof Primitive.List>,
  ComponentPropsWithoutRef<typeof Primitive.List>
>(function TabsList({ className, ...props }, ref) {
  return <Primitive.List {...props} ref={ref} className={classes("au-tabs-list", className)} />;
});

export const TabsTrigger = forwardRef<
  ComponentRef<typeof Primitive.Trigger>,
  ComponentPropsWithoutRef<typeof Primitive.Trigger>
>(function TabsTrigger({ className, ...props }, ref) {
  return (
    <Primitive.Trigger {...props} ref={ref} className={classes("au-tabs-trigger", className)} />
  );
});

export const TabsContent = forwardRef<
  ComponentRef<typeof Primitive.Content>,
  ComponentPropsWithoutRef<typeof Primitive.Content>
>(function TabsContent({ className, ...props }, ref) {
  return (
    <Primitive.Content {...props} ref={ref} className={classes("au-tabs-content", className)} />
  );
});
