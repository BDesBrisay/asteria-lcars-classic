import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Breadcrumb = forwardRef<HTMLElement, ComponentPropsWithoutRef<"nav">>(
  function Breadcrumb({ className, ...props }, ref) {
    return (
      <nav
        aria-label="Breadcrumb"
        {...props}
        ref={ref}
        className={classes("au-breadcrumb", className)}
      />
    );
  },
);

export const BreadcrumbList = forwardRef<HTMLOListElement, ComponentPropsWithoutRef<"ol">>(
  function BreadcrumbList({ className, ...props }, ref) {
    return <ol {...props} ref={ref} className={classes("au-breadcrumb-list", className)} />;
  },
);

export const BreadcrumbItem = forwardRef<HTMLLIElement, ComponentPropsWithoutRef<"li">>(
  function BreadcrumbItem({ className, ...props }, ref) {
    return <li {...props} ref={ref} className={classes("au-breadcrumb-item", className)} />;
  },
);

export const BreadcrumbLink = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<"a">>(
  function BreadcrumbLink({ className, ...props }, ref) {
    return <a {...props} ref={ref} className={classes("au-link", className)} />;
  },
);

export const BreadcrumbPage = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"span">>(
  function BreadcrumbPage({ className, ...props }, ref) {
    return (
      <span aria-current="page" {...props} ref={ref} className={classes("au-current", className)} />
    );
  },
);
