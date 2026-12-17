import { Meta } from "./editorial";

/**
 * Compact operational page header: keeps tables and lists above the fold
 * on 1366×768 laptops and phones. Fluid clamp() title via .display-app.
 */
export default function WorkspaceHeader({ index, eyebrow, title, description, action, meta, children }) {
  return (
    <header>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-2.5">
        <Meta className="text-ink">
          {index ? `${index} — ` : ""}
          {eyebrow}
        </Meta>
        {meta && <Meta>{meta}</Meta>}
      </div>

      <div className="mt-5 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="display-app">{title}</h1>
          {description && <p className="mt-1.5 max-w-xl text-sm text-stone">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {children}
    </header>
  );
}
