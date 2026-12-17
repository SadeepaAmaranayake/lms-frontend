import { NavLink } from "react-router";
import { Meta } from "../../components/editorial";
import { pad } from "@/lib/format";
import useLanguage from "../../i18n/useLanguage";
import { studentNav } from "../data/studentNav";
import LanguageToggle from "./LanguageToggle";

export default function StudentSidebar({ student, onLogout }) {
  const { t } = useLanguage();

  return (
    <aside className="relative z-10 w-full border-b border-border bg-background md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:border-r md:border-b-0">
      <div className="flex h-14 items-center justify-between border-b border-border px-5 md:px-6">
        <span className="text-[15px] font-medium tracking-tight">LessonFlow</span>
        <LanguageToggle />
      </div>

      <div className="hidden border-b border-border px-6 py-8 md:block">
        <Meta>{t("studentPortal")}</Meta>
        <p className="mt-4 text-xl leading-tight font-medium tracking-tight">{student.fullName}</p>
        <Meta className="mt-2">{t("grade", { grade: student.grade })}</Meta>
      </div>

      <nav className="flex-1 overflow-x-auto px-5 py-3 md:overflow-y-auto md:px-6 md:py-10">
        <Meta className="mb-6 hidden md:block">Index</Meta>
        <ul className="flex gap-6 md:block">
          {studentNav.map((item, index) => (
            <li key={item.to} className="shrink-0">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-baseline gap-3 py-2 text-[15px] tracking-tight md:gap-4 ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="meta hidden w-5 shrink-0 md:inline">{pad(index + 1)}</span>
                    <span className="link-quiet relative whitespace-nowrap">
                      {t(item.labelKey)}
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

      <div className="hidden border-t border-border px-6 py-5 md:block">
        <button type="button" onClick={onLogout} className="meta link-quiet text-foreground">
          {t("logout")} ↗
        </button>
      </div>
      <div className="flex justify-end border-t border-border px-5 py-2 md:hidden">
        <button type="button" onClick={onLogout} className="meta link-quiet text-foreground">
          {t("logout")} ↗
        </button>
      </div>
    </aside>
  );
}
