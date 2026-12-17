import { Link } from "react-router";
import LanguageToggle from "./LanguageToggle";

/** White top bar for the public student pages: brand mark, language, optional action. */
export default function PublicTopBar({ action, sticky = false }) {
  return (
    <header className={`border-b border-hairline bg-surface ${sticky ? "sticky top-0 z-20" : ""}`}>
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 pr-3 pl-5 sm:pr-8 sm:pl-10 lg:pr-14 lg:pl-16">
        <Link to="/student" className="flex min-h-11 items-center gap-2.5">
          <span aria-hidden="true" className="size-2.5 bg-brand" />
          <span className="text-[15px] font-medium tracking-tight text-ink">LessonFlow</span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageToggle touch />
          {action}
        </div>
      </div>
    </header>
  );
}
