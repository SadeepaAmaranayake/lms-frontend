import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";

function Feedback({ id, error, hint }) {
  if (error) {
    return (
      <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">
        {error}
      </p>
    );
  }
  return hint ? (
    <p id={`${id}-hint`} className="mt-1.5 text-xs text-stone">
      {hint}
    </p>
  ) : null;
}

function describedBy(id, error, hint) {
  if (error) return `${id}-error`;
  return hint ? `${id}-hint` : undefined;
}

/** Text input with a leading icon, label, hint and inline error. */
export function IconInput({ id, label, icon: Icon, error, hint, className = "", ...inputProps }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative mt-1.5">
        <Icon
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-stone"
        />
        <input
          {...inputProps}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(id, error, hint)}
          className="field pl-10 text-[15px]"
        />
      </div>
      <Feedback id={id} error={error} hint={hint} />
    </div>
  );
}

/**
 * Password input with a 44px Show/Hide toggle. The toggle is type="button"
 * so it can never submit the form; aria-pressed reports its state.
 */
export function PasswordInput({
  id,
  label,
  error,
  hint,
  labelAside,
  showLabel = "Show password",
  className = "",
  ...inputProps
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="block text-sm font-medium text-ink">
          {label}
        </label>
        {labelAside}
      </div>
      <div className="relative mt-1.5">
        <Lock
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-stone"
        />
        <input
          {...inputProps}
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(id, error, hint)}
          className="field pr-12 pl-10 text-[15px]"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={showLabel}
          aria-pressed={visible}
          aria-controls={id}
          className="absolute top-0 right-0 grid size-11 place-items-center rounded-r-lg text-stone transition-colors duration-150 hover:text-ink"
        >
          {visible ? (
            <EyeOff size={18} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Eye size={18} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>
      <Feedback id={id} error={error} hint={hint} />
    </div>
  );
}

/** Form-level alert (wrong credentials, wrong code). */
export function FormAlert({ id, children }) {
  return (
    <p id={id} role="alert" className="rounded-lg border border-danger-border bg-danger-soft px-3.5 py-2.5 text-sm text-danger">
      {children}
    </p>
  );
}

/** Form-level success (verified, password updated). */
export function FormSuccess({ children }) {
  return (
    <p role="status" className="rounded-lg border border-success-border bg-success-soft px-3.5 py-2.5 text-sm text-success">
      {children}
    </p>
  );
}
