"use client";

import type { FieldVariant } from "../field-variant.js";
import { useId } from "react";
import type { ComponentProps, ReactNode } from "react";

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  id: string;
};

function Field({ label, id, hint, error, children }: FieldProps) {
  return <div className="lcars-classic-field" data-invalid={Boolean(error)}>
    <label htmlFor={id}>{label}</label>
    {children}
    {(error || hint) && <small id={id + "-detail"}>{error || hint}</small>}
  </div>;
}

type FieldOptions = Omit<FieldProps, "children" | "id"> & { variant?: FieldVariant };

function useField(id: string | undefined, hint: string | undefined, error: string | undefined, describedBy: string | undefined) {
  const generated = useId();
  const fieldId = id ?? generated;
  return {
    id: fieldId,
    "aria-describedby": [describedBy, (hint || error) && fieldId + "-detail"].filter(Boolean).join(" ") || undefined,
  };
}

export function LcarsInput({ label, hint, error, id, variant = "rail", ...props }: ComponentProps<"input"> & FieldOptions) {
  const field = useField(id, hint, error, props["aria-describedby"]);
  return <Field id={field.id} label={label} hint={hint} error={error}>
    <input {...props} {...field} data-entry-variant={variant} aria-invalid={error ? true : props["aria-invalid"]} />
  </Field>;
}

export function LcarsSelect({ label, hint, error, id, variant = "rail", ...props }: ComponentProps<"select"> & FieldOptions) {
  const field = useField(id, hint, error, props["aria-describedby"]);
  return <Field id={field.id} label={label} hint={hint} error={error}>
    <select {...props} {...field} data-entry-variant={variant} aria-invalid={error ? true : props["aria-invalid"]} />
  </Field>;
}

export function LcarsTextarea({ label, hint, error, id, variant = "rail", ...props }: ComponentProps<"textarea"> & FieldOptions) {
  const field = useField(id, hint, error, props["aria-describedby"]);
  return <Field id={field.id} label={label} hint={hint} error={error}>
    <textarea {...props} {...field} data-entry-variant={variant} aria-invalid={error ? true : props["aria-invalid"]} />
  </Field>;
}

export function LcarsDisclosure({ summary, children, className, ...props }: Omit<ComponentProps<"details">, "summary"> & { summary: ReactNode }) {
  return <details {...props} className={["lcars-classic-disclosure", className].filter(Boolean).join(" ")}>
    <summary>{summary}</summary>
    <div>{children}</div>
  </details>;
}
