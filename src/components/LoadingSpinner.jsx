export default function LoadingSpinner({ label = "Loading" }) {
  return (
    <span role="status" aria-label={label} className="inline-flex items-center gap-3">
      <span className="size-1.5 animate-pulse bg-current" />
      <span>{label}</span>
    </span>
  );
}
