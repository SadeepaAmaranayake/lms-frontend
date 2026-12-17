import { FileText, LayoutDashboard, LogOut, SquarePlay, UserRound, Video, Wallet } from "lucide-react";
import { Link, NavLink } from "react-router";
import { Meta } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import { studentBottomNav, studentNav } from "../data/studentNav";
import LanguageToggle from "./LanguageToggle";
import PaymentStatus from "./PaymentStatus";

const TAB_ICONS = {
  dashboard: LayoutDashboard,
  classes: Video,
  tutes: FileText,
  courses: SquarePlay,
  payments: Wallet,
};

function BrandMark() {
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden="true" className="size-2.5 shrink-0 bg-brand" />
      <span className="text-[15px] font-medium tracking-tight text-ink">LessonFlow</span>
    </span>
  );
}

function SidebarLink({ item, index }) {
  const { t } = useLanguage();

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        `flex min-h-11 items-center gap-3 border-l-2 px-5 text-sm transition-colors duration-150 ${
          isActive
            ? "border-brand bg-brand-soft font-medium text-brand"
            : "border-transparent text-stone hover:bg-surface-subtle hover:text-ink"
        }`
      }
    >
      <span className="w-5 shrink-0 font-mono text-[11px] tabular-nums opacity-70">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="min-w-0">{t(item.labelKey)}</span>
    </NavLink>
  );
}

/** Desktop rail (md+): brand, identity card, indexed nav, logout. */
export default function StudentSidebar({ student, onLogout }) {
  const { t } = useLanguage();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-hairline bg-surface md:flex">
      <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-hairline pr-3 pl-5">
        <BrandMark />
        <LanguageToggle touch />
      </div>

      <div className="shrink-0 border-b border-hairline bg-paper px-5 py-4">
        <p className="truncate text-sm font-medium text-ink">{student.fullName}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Meta>{t("grade", { grade: student.grade })}</Meta>
          <PaymentStatus status={student.paymentStatus} />
        </div>
      </div>

      <nav aria-label={t("portalNav")} className="min-h-0 flex-1 overflow-y-auto py-3">
        <ul>
          {studentNav.map((item, index) =>
            item.secondary ? null : (
              <li key={item.to}>
                <SidebarLink item={item} index={index} />
              </li>
            ),
          )}
        </ul>
        <ul className="mt-4 border-t border-hairline pt-4">
          {studentNav.map((item, index) =>
            item.secondary ? (
              <li key={item.to}>
                <SidebarLink item={item} index={index} />
              </li>
            ) : null,
          )}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-hairline p-2">
        <button
          type="button"
          onClick={onLogout}
          className="flex min-h-11 w-full items-center gap-3 px-3 text-left text-sm text-stone transition-colors duration-150 hover:bg-danger-soft hover:text-danger"
        >
          <LogOut size={16} strokeWidth={1.5} aria-hidden="true" />
          {t("logout")}
        </button>
      </div>
    </aside>
  );
}

/** Mobile (< md) sticky top bar: brand, grade, language, profile, logout. */
export function StudentTopBar({ student, onLogout }) {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 border-b border-hairline bg-surface pr-1 pl-4 md:hidden">
      <div className="flex min-w-0 items-center gap-2.5">
        <BrandMark />
        <span className="meta shrink-0 border border-hairline bg-paper px-2 py-0.5 text-ink">
          {t("grade", { grade: student.grade })}
        </span>
      </div>
      <div className="flex shrink-0 items-center">
        <LanguageToggle touch />
        <Link
          to="/student/profile"
          aria-label={t("profile")}
          className="grid min-h-11 min-w-11 place-items-center text-ink transition-colors duration-150 hover:bg-surface-subtle"
        >
          <UserRound size={18} strokeWidth={1.5} aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={onLogout}
          aria-label={t("logout")}
          className="grid min-h-11 min-w-11 place-items-center text-ink transition-colors duration-150 hover:bg-danger-soft hover:text-danger"
        >
          <LogOut size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

/** Mobile (< md) fixed thumb navigation: five core tabs above the home indicator. */
export function StudentBottomNav() {
  const { t } = useLanguage();

  return (
    <nav
      aria-label={t("mobileTabs")}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {studentBottomNav.map((item) => {
          const Icon = TAB_ICONS[item.icon];
          return (
            <li key={item.to} className="min-w-0">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `-mt-px flex min-h-14 flex-col items-center justify-center gap-1 border-t-2 px-1 transition-colors duration-150 ${
                    isActive ? "border-brand bg-brand-soft/40 text-brand" : "border-transparent text-stone"
                  }`
                }
              >
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                <span className="max-w-full truncate text-[11px] leading-tight font-medium">{t(item.labelKey)}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
