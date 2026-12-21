import type { ReactElement, ReactNode } from "react";

interface FormFieldProps {
  readonly id: string;
  readonly label: string;
  readonly optional?: boolean;
  readonly error?: string;
  readonly hint?: string;
  readonly children: ReactNode;
  readonly className?: string;
}

/** Label + control + written error message (colour is never the only cue). */
export const FormField = ({
  id,
  label,
  optional = false,
  error,
  hint,
  children,
  className = "",
}: FormFieldProps): ReactElement => (
  <div className={className}>
    <label htmlFor={id} className="mb-2 block text-[14px] font-bold leading-5 text-plum">
      {label}
      {optional ? <span className="font-normal text-charcoal-subtle"> (optional)</span> : null}
    </label>
    {children}
    {hint && !error ? (
      <p className="mt-1.5 text-[13px] leading-5 text-charcoal-subtle">{hint}</p>
    ) : null}
    {error ? (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] font-semibold leading-5 text-danger">
        {error}
      </p>
    ) : null}
  </div>
);
