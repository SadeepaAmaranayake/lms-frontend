import { useId } from "react";

export default function FormField({ label, error, multiline = false, className = "", ...inputProps }) {
  const generatedId = useId();
  const id = inputProps.id ?? generatedId;
  const Input = multiline ? "textarea" : "input";

  return (
    <label className={`block ${className}`} htmlFor={id}>
      <span className="meta">
        {label}
        {inputProps.required && <span className="text-foreground"> *</span>}
      </span>
      <Input
        {...inputProps}
        id={id}
        rows={multiline ? 4 : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`field mt-2 ${multiline ? "resize-y py-3" : ""} ${
          inputProps.type === "file" ? "text-sm file:mr-4 file:border file:border-border file:bg-transparent file:px-3 file:py-1.5 file:text-sm" : ""
        }`}
      />
      {error && (
        <span id={`${id}-error`} className="mt-2 block text-xs text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}
