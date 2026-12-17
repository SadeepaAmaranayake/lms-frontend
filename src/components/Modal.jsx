import { useEffect, useId, useRef } from "react";

export default function Modal({ open, title, description, onClose, children }) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousFocus = document.activeElement;
    const frame = window.requestAnimationFrame(() => dialogRef.current?.focus());
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div
      className="overlay-in fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-foreground/35 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className="dialog-in w-full max-w-2xl border border-foreground bg-background outline-none"
      >
        <header className="flex items-start justify-between gap-6 border-b border-border px-6 pt-6 pb-5 sm:px-8">
          <div>
            <h2 id={titleId} className="display text-3xl">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="mt-3 text-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>
          <button type="button" aria-label="Close dialog" onClick={onClose} className="meta link-quiet text-foreground">
            Close
          </button>
        </header>
        <div className="px-6 py-8 sm:px-8">{children}</div>
      </section>
    </div>
  );
}
