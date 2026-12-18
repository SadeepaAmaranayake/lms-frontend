import { useId } from "react";

const CONTROL =
  "block min-h-11 w-full cursor-pointer appearance-none rounded-lg border border-hairline bg-surface py-2 pr-10 pl-3.5 text-[15px] text-ink outline-none transition-colors duration-150 focus:border-brand focus:ring-3 focus:ring-brand-soft focus-visible:outline-none aria-invalid:border-danger aria-invalid:ring-3 aria-invalid:ring-danger-soft";

export default function SelectField({ label, options, error, className = "", placeholder = "Select an option", ...selectProps }) {
  const generatedId = useId();
  const id = selectProps.id ?? generatedId;

  return (
    <label className={`block ${className}`} htmlFor={id}>
      <span className="text-sm font-medium text-ink">
        {label}
        {selectProps.required && <span className="text-danger"> *</span>}
      </span>
      <span className="relative mt-2 block">
        <select
          {...selectProps}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={CONTROL}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {/* Crisp chevron: native select stays consistent across iOS, Android, macOS, Windows. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="pointer-events-none absolute top-1/2 right-3.5 size-3 -translate-y-1/2 text-stone"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        >
          <path d="M2 4.25 6 8.25l4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {error && (
        <span id={`${id}-error`} className="mt-1.5 block text-xs text-danger">
          {error}
        </span>
      )}
    </label>
  );
}
