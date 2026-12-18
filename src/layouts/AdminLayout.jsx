import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router";
import CommandPalette from "../components/CommandPalette";
import Sidebar from "../components/Sidebar";
import { adminNav } from "../data/adminNav";
import { SHORTCUT_LABEL } from "@/lib/shortcut";

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const activeNavLabel =
    adminNav.find((item) => pathname === item.to || pathname.startsWith(`${item.to}/`))?.label ?? "Workspace";

  function logout() {
    sessionStorage.removeItem("lms-admin");
    navigate("/login");
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-paper">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="md:pl-64">
        <header className="sticky top-0 z-20 border-b border-hairline bg-surface">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                aria-label="Open navigation"
                onClick={() => setMenuOpen(true)}
                className="-ml-2 grid min-h-11 min-w-11 place-items-center rounded-lg px-3 text-ink transition-colors duration-150 hover:bg-surface-subtle md:hidden"
              >
                <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <nav aria-label="Breadcrumb" className="meta flex min-w-0 items-center gap-2">
                <span className="hidden sm:inline">Teacher Workspace</span>
                <span aria-hidden="true" className="hidden text-hairline-strong sm:inline">/</span>
                <span aria-current="page" className="truncate font-semibold text-ink">
                  {activeNavLabel}
                </span>
              </nav>
            </div>

            <div className="flex shrink-0 items-center gap-1 sm:gap-3">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="hidden min-h-10 min-w-64 items-center gap-2.5 rounded-lg border border-hairline bg-paper px-3 text-sm text-stone transition-colors duration-150 hover:border-hairline-strong hover:text-ink sm:inline-flex"
              >
                <Search size={14} strokeWidth={1.5} aria-hidden="true" />
                Search workspace…
                <kbd className="ml-auto rounded-md border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] text-stone">
                  {SHORTCUT_LABEL}
                </kbd>
              </button>
              <button
                type="button"
                aria-label="Search workspace"
                onClick={() => setPaletteOpen(true)}
                className="grid min-h-11 min-w-11 place-items-center rounded-lg text-ink transition-colors duration-150 hover:bg-surface-subtle sm:hidden"
              >
                <Search size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={logout}
                className="min-h-11 rounded-lg px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-danger-soft hover:text-danger"
              >
                Log out
              </button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 md:py-8 lg:px-10">
          <Outlet />
        </main>
      </div>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  );
}
