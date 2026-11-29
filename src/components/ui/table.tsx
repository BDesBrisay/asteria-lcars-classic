import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { classes } from "./classes.js";

export const TableHeader = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<"thead">>(
  function TableHeader({ className, ...props }, ref) {
    return <thead {...props} ref={ref} className={classes("au-table-head", className)} />;
  },
);

export const TableBody = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<"tbody">>(
  function TableBody({ className, ...props }, ref) {
    return <tbody {...props} ref={ref} className={classes("au-table-body", className)} />;
  },
);

export const TableRow = forwardRef<HTMLTableRowElement, ComponentPropsWithoutRef<"tr">>(
  function TableRow({ className, ...props }, ref) {
    return <tr {...props} ref={ref} className={classes("au-table-row", className)} />;
  },
);

export const TableHead = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<"th">>(
  function TableHead({ className, ...props }, ref) {
    return <th {...props} ref={ref} className={classes("au-table-heading", className)} />;
  },
);

export const TableCell = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<"td">>(
  function TableCell({ className, ...props }, ref) {
    return <td {...props} ref={ref} className={classes("au-table-cell", className)} />;
  },
);

export const TableCaption = forwardRef<
  HTMLTableCaptionElement,
  ComponentPropsWithoutRef<"caption">
>(function TableCaption({ className, ...props }, ref) {
  return <caption {...props} ref={ref} className={classes("au-table-caption", className)} />;
});

export const Table = forwardRef<HTMLTableElement, ComponentPropsWithoutRef<"table">>(function Table(
  { className, ...props },
  ref,
) {
  return (
    <div className="au-table-scroll">
      <table {...props} ref={ref} className={classes("au-table", className)} />
    </div>
  );
});
