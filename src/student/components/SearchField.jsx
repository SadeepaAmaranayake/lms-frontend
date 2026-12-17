export default function SearchField({ id, label, value, onChange, placeholder, visibleLabel = false }) {
  return (
    <div className="max-w-xl">
      <label htmlFor={id} className={visibleLabel ? "meta block" : "sr-only"}>
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="field mt-2 text-lg"
      />
    </div>
  );
}
