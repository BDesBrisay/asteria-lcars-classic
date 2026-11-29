import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

type TableProps = ComponentPropsWithoutRef<"table"> & { containerClassName?: string };

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { className, containerClassName, ...props },
  ref,
) {
  return (
    <div className={containerClassName ? "au-table-scroll " + containerClassName : "au-table-scroll"}>
      <table {...props} ref={ref} className={className ? "au-table " + className : "au-table"} />
    </div>
  );
});
