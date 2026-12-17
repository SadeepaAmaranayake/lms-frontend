export default function ErrorMessage({ children }) {
  if (!children) return null;

  return (
    <p role="alert" className="border-l border-destructive py-1 pl-4 text-sm text-destructive">
      {children}
    </p>
  );
}
