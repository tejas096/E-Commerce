import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hint?: string;
  error?: string;
  labelAction?: ReactNode;
}

/**
 * Accessible password input with visibility toggle and optional label-row action (e.g. Forgot password).
 */
export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  function PasswordField(
    { label, hint, error, labelAction, id, className = "", ...props },
    ref,
  ) {
    const [visible, setVisible] = useState(false);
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
          {labelAction}
        </div>
        <div className="relative flex items-center">
          <input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={`w-full pl-4 pr-11 py-3 rounded border bg-surface text-on-surface placeholder:text-text-secondary font-body text-body-md focus:outline-none transition-colors duration-state-change ${
              error
                ? "border-error bg-error-tint focus:border-error focus:ring-1 focus:ring-error"
                : "border-border-default focus:border-border-strong focus:ring-1 focus:ring-border-strong"
            } ${className}`}
            {...props}
          />
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-secondary hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {visible ? (
              <EyeOff className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Eye className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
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
