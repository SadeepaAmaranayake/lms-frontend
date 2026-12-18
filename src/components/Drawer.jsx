import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { Meta } from "./editorial";

const WIDTHS = {
  sm: "max-w-md",
  md: "max-w-[520px]",
  lg: "max-w-2xl",
};

/**
 * Right-side slide-over inspector on @base-ui/react/dialog.
 * Sticky header, scrollable body, optional sticky footer.
 */
export default function Drawer({ open, title, description, eyebrow, onClose, children, footer, width = "md" }) {
  return (
    <Dialog.Root
      open={Boolean(open)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose?.();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop fixed inset-0 z-[60] bg-ink/30" />
        <Dialog.Popup
          aria-modal="true"
          className={`drawer-panel fixed inset-y-0 right-0 z-[60] flex w-full flex-col border-l border-hairline bg-surface shadow-[var(--shadow-overlay)] outline-none ${
            WIDTHS[width] ?? WIDTHS.md
          }`}
        >
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-hairline py-4 pr-3 pl-5 sm:pl-6">
            <div className="min-w-0 pt-1">
              {eyebrow && <Meta className="mb-2">{eyebrow}</Meta>}
              <Dialog.Title className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{title}</Dialog.Title>
              {description && (
                <Dialog.Description className="mt-2 text-sm text-stone">{description}</Dialog.Description>
              )}
            </div>
            <Dialog.Close
              aria-label="Close panel"
              className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-lg text-stone transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </Dialog.Close>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-6">{children}</div>

          {footer && (
            <footer className="shrink-0 border-t border-hairline bg-surface px-5 py-4 sm:px-6">{footer}</footer>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
