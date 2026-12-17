import { useId } from "react";

export default function SelectField({ label, options, error, className = "", ...selectProps }) {
  const generatedId = useId();
  const id = selectProps.id ?? generatedId;

  return (
    <label className={`block ${className}`} htmlFor={id}>
      <span className="meta">
        {label}
        {selectProps.required && <span className="text-foreground"> *</span>}
      </span>
      <select
        {...selectProps}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field mt-2 cursor-pointer"
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={`${id}-error`} className="mt-2 block text-xs text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}
