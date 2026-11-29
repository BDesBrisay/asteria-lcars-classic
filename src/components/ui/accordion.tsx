"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-accordion";
import { classes } from "./classes.js";

export const Accordion = Primitive.Root;

export const AccordionItem = forwardRef<
  ComponentRef<typeof Primitive.Item>,
  ComponentPropsWithoutRef<typeof Primitive.Item>
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <Primitive.Item {...props} ref={ref} className={classes("au-accordion-item", className)} />
  );
});

export const AccordionTrigger = forwardRef<
  ComponentRef<typeof Primitive.Trigger>,
  ComponentPropsWithoutRef<typeof Primitive.Trigger>
>(function AccordionTrigger({ className, children, ...props }, ref) {
  return (
    <Primitive.Header className="au-accordion-heading">
      <Primitive.Trigger
        {...props}
        ref={ref}
        className={classes("au-accordion-trigger", className)}
      >
        {children}
        <span aria-hidden="true" className="au-chevron" />
      </Primitive.Trigger>
    </Primitive.Header>
  );
});

export const AccordionContent = forwardRef<
  ComponentRef<typeof Primitive.Content>,
  ComponentPropsWithoutRef<typeof Primitive.Content>
>(function AccordionContent({ className, ...props }, ref) {
  return (
    <Primitive.Content
      {...props}
      ref={ref}
      className={classes("au-accordion-content", className)}
    />
  );
});
