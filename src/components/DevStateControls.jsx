const states = [
  "success",
  "loading",
  "empty",
  "error",
  "no-results",
  "unauthorized",
  "payment-required",
  "file-unavailable",
  "offline",
];

export default function DevStateControls({ value, onChange }) {
  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <div className="mb-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-dashed border-border py-3">
      <label htmlFor="development-state" className="meta">
        Dev — page state
      </label>
      <select
        id="development-state"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="meta cursor-pointer bg-transparent text-foreground outline-none"
      >
        {states.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>
    </div>
  );
}
