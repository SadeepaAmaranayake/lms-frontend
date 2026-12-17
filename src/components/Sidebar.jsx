import { X } from "lucide-react";
import { NavLink } from "react-router";
import { adminNav as items } from "../data/adminNav";
import { pad } from "@/lib/format";
import { Tag } from "./editorial";

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="overlay-in fixed inset-0 z-30 bg-ink/30 md:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-hairline bg-surface transition-transform duration-[180ms] ease-inertia md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-hairline px-5">
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2.5 bg-brand" />
            <span className="text-[15px] font-medium tracking-tight text-ink">LessonFlow</span>
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="-mr-3 grid min-h-11 min-w-11 place-items-center text-ink transition-colors duration-150 hover:bg-surface-subtle md:hidden"
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Workspace" className="flex-1 overflow-y-auto px-3 py-5">
          <ul className="space-y-0.5">
            {items.map(({ to, label }, index) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex min-h-10 items-center gap-3 border-l-2 px-3 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-transparent text-stone hover:bg-surface-subtle hover:text-ink"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`font-mono text-[11px] tabular-nums ${isActive ? "text-brand" : "text-stone"}`}>
                        {pad(index + 1)}
                      </span>
                      {label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-hairline px-5 py-4">
          <Tag tone="neutral">Prototype · Local state</Tag>
        </div>
      </aside>
    </>
  );
}
