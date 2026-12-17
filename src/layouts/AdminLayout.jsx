import { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import { Meta } from "../components/editorial";
import { YEAR, pad } from "@/lib/format";

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function logout() {
    sessionStorage.removeItem("lms-admin");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="md:pl-64">
        <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-sm">
          <div className="flex h-14 items-center justify-between px-5 sm:px-10 lg:px-16">
            <div className="flex items-center gap-6">
              <button
                type="button"
                aria-label="Open navigation"
                onClick={() => setMenuOpen(true)}
                className="meta link-quiet text-foreground md:hidden"
              >
                Menu
              </button>
              <Meta className="hidden text-foreground sm:block">Teacher workspace</Meta>
              <Meta className="hidden sm:block">
                {pad(new Date().getMonth() + 1)} / {YEAR}
              </Meta>
            </div>
            <div className="flex items-center gap-6">
              <Meta className="hidden lg:block">6.9271° N, 79.8612° E</Meta>
              <button type="button" onClick={logout} className="meta link-quiet text-foreground">
                Log out ↗
              </button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1400px] px-5 pt-16 pb-24 sm:px-10 md:pt-24 lg:px-16">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
