import { forwardRef, useId, type InputHTMLAttributes } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  optionalLabel?: string;
}

/**
 * Accessible labelled text/email/tel input with optional hint and error association.
 */
export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  function InputField(
    { label, hint, error, optionalLabel, id, className = "", ...props },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={inputId}
            className="font-label text-label-md text-on-surface"
          >
            {label}
          </label>
          {optionalLabel ? (
            <span className="font-body text-body-sm text-text-secondary">
              {optionalLabel}
            </span>
          ) : null}
        </div>
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`w-full px-4 py-3 rounded border bg-surface text-on-surface placeholder:text-text-secondary font-body text-body-md focus:outline-none transition-colors duration-state-change ${
            error
              ? "border-error bg-error-tint focus:border-error focus:ring-1 focus:ring-error"
              : "border-border-default focus:border-border-strong focus:ring-1 focus:ring-border-strong"
          } ${className}`}
          {...props}
        />
        {hint ? (
          <span id={hintId} className="font-body text-body-sm text-on-surface-secondary">
            {hint}
          </span>
        ) : null}
        {error ? (
          <span id={errorId} className="font-body text-body-sm text-error">
            {error}
          </span>
        ) : null}
      </div>
    );
  },
);
