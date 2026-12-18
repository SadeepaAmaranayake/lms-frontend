import { useId } from "react";

const CONTROL =
  "mt-2 block min-h-11 w-full rounded-lg border border-hairline bg-surface px-3.5 text-[15px] text-ink outline-none transition-colors duration-150 placeholder:text-[#94a3b8] focus:border-brand focus:ring-3 focus:ring-brand-soft focus-visible:outline-none aria-invalid:border-danger aria-invalid:ring-3 aria-invalid:ring-danger-soft";

export default function FormField({ label, error, multiline = false, className = "", ...inputProps }) {
  const generatedId = useId();
  const id = inputProps.id ?? generatedId;
  const Input = multiline ? "textarea" : "input";
  const isFile = inputProps.type === "file";

  return (
    <label className={`block ${className}`} htmlFor={id}>
      <span className="text-sm font-medium text-ink">
        {label}
        {inputProps.required && <span className="text-danger"> *</span>}
      </span>
      <Input
        {...inputProps}
        id={id}
        rows={multiline ? 4 : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${CONTROL} ${multiline ? "resize-y py-2.5" : "py-2"} ${
          isFile
            ? "text-sm file:mr-4 file:min-h-8 file:cursor-pointer file:rounded-md file:border file:border-hairline file:bg-surface-subtle file:px-3 file:text-sm file:text-ink"
            : ""
        }`}
      />
      {error && (
        <span id={`${id}-error`} className="mt-1.5 block text-xs text-danger">
          {error}
        </span>
      )}
    </label>
  );
}
