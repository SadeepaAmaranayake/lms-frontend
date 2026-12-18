import { Meta } from "./editorial";

/**
 * Calm page header: small eyebrow, title, description and action.
 * Callers may still pass `index`; it is intentionally not rendered.
 */
export default function WorkspaceHeader({ eyebrow, title, description, action, meta, children }) {
  return (
    <header>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {(eyebrow || meta) && (
            <div className="mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
              {eyebrow && <Meta className="text-brand">{eyebrow}</Meta>}
              {meta && <Meta>{meta}</Meta>}
            </div>
          )}
          <h1 className="display-app">{title}</h1>
          {description && <p className="mt-1.5 max-w-2xl text-sm text-stone">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {children}
    </header>
  );
}
