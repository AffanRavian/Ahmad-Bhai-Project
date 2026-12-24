import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import type { FieldName } from "./request-schema";

type ControlProps = {
  id: string;
  name: FieldName;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

type FieldProps = {
  name: FieldName;
  label: string;
  hint?: string;
  error: string | undefined;
  className?: string;
  /** Receives everything that ties the control to its label, hint and error. */
  children: (control: ControlProps) => ReactNode;
};

const controlStyle =
  "mt-1.5 block min-h-12 w-full rounded-control border bg-white px-4 py-2.5 aria-invalid:border-error aria-invalid:ring-1 aria-invalid:ring-error border-ink-soft";

export function Field({ name, label, hint, error, className, children }: FieldProps) {
  const id = `booking-${name}`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(" ");

  return (
    <div className={className}>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-small text-ink-soft">
          {hint}
        </p>
      )}
      {children({
        id,
        name,
        className: controlStyle,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy || undefined,
      })}
      {error && (
        <p id={errorId} className="mt-1.5 flex gap-1.5 text-small font-medium text-error">
          <Icon name="alert" className="mt-0.5 size-4" />
          {error}
        </p>
      )}
    </div>
  );
}
