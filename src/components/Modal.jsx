import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

const SIZES = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-2xl",
};

/**
 * Accessible modal on @base-ui/react/dialog: focus trap + restore,
 * Escape and backdrop dismiss, body scroll lock, aria-modal.
 * Props are backwards compatible: { open, title, description, onClose, children }.
 */
export default function Modal({ open, title, description, onClose, children, size = "md" }) {
  return (
    <Dialog.Root
      open={Boolean(open)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose?.();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop fixed inset-0 z-[60] bg-ink/30" />
        <Dialog.Popup
          aria-modal="true"
          className={`dialog-popup fixed top-1/2 left-1/2 z-[60] flex max-h-[90svh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-hairline bg-surface shadow-[var(--shadow-overlay)] outline-none ${
            SIZES[size] ?? SIZES.md
          }`}
        >
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-hairline py-4 pr-3 pl-5 sm:pl-6">
            <div className="min-w-0 pt-1.5">
              <Dialog.Title className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{title}</Dialog.Title>
              {description && (
                <Dialog.Description className="mt-2 text-sm text-stone">{description}</Dialog.Description>
              )}
            </div>
            <Dialog.Close
              aria-label="Close dialog"
              className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-lg text-stone transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </Dialog.Close>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-6">{children}</div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
