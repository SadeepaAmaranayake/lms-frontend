import { Link } from "react-router";
import LanguageToggle from "./LanguageToggle";

/** 72px white public navbar: brand, in-page links (desktop), language and action. */
export default function PublicTopBar({ links = [], action }) {
  return (
    <header className="sticky top-0 z-20 border-b border-hairline bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link to="/student" className="flex min-h-11 items-center gap-2.5">
          <span aria-hidden="true" className="size-3 rounded-[4px] bg-brand" />
          <span className="text-lg font-semibold tracking-tight text-ink">LessonFlow</span>
        </Link>

        {links.length > 0 && (
          <nav aria-label="Page sections" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-stone transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <LanguageToggle touch />
          {action}
        </div>
      </div>
    </header>
  );
}
