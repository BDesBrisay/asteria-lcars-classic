import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const Pagination = forwardRef<HTMLElement, ComponentPropsWithoutRef<"nav">>(
  function Pagination({ className, ...props }, ref) {
    return (
      <nav
        aria-label="Pagination"
        {...props}
        ref={ref}
        className={classes("au-pagination", className)}
      />
    );
  },
);

export const PaginationLink = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<"a">>(
  function PaginationLink({ className, ...props }, ref) {
    return <a {...props} ref={ref} className={classes("au-pagination-link", className)} />;
  },
);
