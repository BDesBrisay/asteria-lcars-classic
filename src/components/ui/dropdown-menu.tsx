"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ComponentRef } from "react";
import * as Primitive from "@radix-ui/react-dropdown-menu";
import { classes } from "./classes.js";

export const DropdownMenu = Primitive.Root;
export const DropdownMenuTrigger = forwardRef<
  ComponentRef<typeof Primitive.Trigger>,
  ComponentPropsWithoutRef<typeof Primitive.Trigger> & { showCaret?: boolean }
>(function DropdownMenuTrigger({ className, showCaret = true, ...props }, ref) {
  return <Primitive.Trigger {...props} ref={ref} className={classes(showCaret && "au-menu-trigger", className)} />;
});
export const DropdownMenuGroup = Primitive.Group;
export const DropdownMenuRadioGroup = Primitive.RadioGroup;

export const DropdownMenuContent = forwardRef<
  ComponentRef<typeof Primitive.Content>,
  ComponentPropsWithoutRef<typeof Primitive.Content> & {
    container?: ComponentPropsWithoutRef<typeof Primitive.Portal>["container"];
  }
>(function DropdownMenuContent({ className, container, ...props }, ref) {
  return (
    <Primitive.Portal container={container}>
      <Primitive.Content
        sideOffset={6}
        collisionPadding={10}
        {...props}
        ref={ref}
        className={classes("au-popup au-menu", className)}
      />
    </Primitive.Portal>
  );
});

export const DropdownMenuItem = forwardRef<
  ComponentRef<typeof Primitive.Item>,
  ComponentPropsWithoutRef<typeof Primitive.Item>
>(function DropdownMenuItem({ className, ...props }, ref) {
  return <Primitive.Item {...props} ref={ref} className={classes("au-menu-item", className)} />;
});

export const DropdownMenuLabel = forwardRef<
  ComponentRef<typeof Primitive.Label>,
  ComponentPropsWithoutRef<typeof Primitive.Label>
>(function DropdownMenuLabel({ className, ...props }, ref) {
  return <Primitive.Label {...props} ref={ref} className={classes("au-menu-label", className)} />;
});

export const DropdownMenuSeparator = forwardRef<
  ComponentRef<typeof Primitive.Separator>,
  ComponentPropsWithoutRef<typeof Primitive.Separator>
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return (
    <Primitive.Separator {...props} ref={ref} className={classes("au-separator", className)} />
  );
});

export const DropdownMenuCheckboxItem = forwardRef<
  ComponentRef<typeof Primitive.CheckboxItem>,
  ComponentPropsWithoutRef<typeof Primitive.CheckboxItem>
>(function DropdownMenuCheckboxItem({ className, children, ...props }, ref) {
  return (
    <Primitive.CheckboxItem
      {...props}
      ref={ref}
      className={classes("au-menu-item au-menu-choice", className)}
    >
      <Primitive.ItemIndicator className="au-item-indicator" aria-hidden="true">
        ✓
      </Primitive.ItemIndicator>
      {children}
    </Primitive.CheckboxItem>
  );
});

export const DropdownMenuRadioItem = forwardRef<
  ComponentRef<typeof Primitive.RadioItem>,
  ComponentPropsWithoutRef<typeof Primitive.RadioItem>
>(function DropdownMenuRadioItem({ className, children, ...props }, ref) {
  return (
    <Primitive.RadioItem
      {...props}
      ref={ref}
      className={classes("au-menu-item au-menu-choice", className)}
    >
      <Primitive.ItemIndicator className="au-item-indicator" aria-hidden="true">
        ●
      </Primitive.ItemIndicator>
      {children}
    </Primitive.RadioItem>
  );
});
