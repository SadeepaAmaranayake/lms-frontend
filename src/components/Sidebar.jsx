import { NavLink } from "react-router";
import { adminNav as items } from "../data/adminNav";
import { Meta } from "./editorial";
import { pad } from "@/lib/format";


export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="overlay-in fixed inset-0 z-30 bg-foreground/30 md:hidden"
        />
      )}
      <aside
        className={`drawer fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-background md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-6">
          <span className="text-[15px] font-medium tracking-tight">LessonFlow</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="meta link-quiet text-foreground md:hidden"
          >
            Close
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-10">
          <Meta className="mb-6">Index</Meta>
          <ul>
            {items.map(({ to, label }, index) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-baseline gap-4 py-2 text-[15px] tracking-tight ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="meta w-5 shrink-0">{pad(index + 1)}</span>
                      <span className="link-quiet relative">
                        {label}
                        <span
                          aria-hidden="true"
                          className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-foreground transition-transform duration-700 ease-inertia ${
                            isActive ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-border px-6 py-5">
          <Meta className="text-foreground">Mock data mode</Meta>
          <Meta className="mt-1">No database connected</Meta>
        </div>
      </aside>
    </>
  );
}
