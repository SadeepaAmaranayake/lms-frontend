import { CircleCheck } from "lucide-react";
import classroom from "../assets/teacher-classroom.jpg";

/**
 * 50/50 sign-in layout: brand panel (desktop) + white form column.
 * Panel copy comes in as props so the admin and student pages share it.
 */
export default function AuthSplit({ panelTitle, panelBody, panelPoints = [], panelFooter, topBar, children }) {
  return (
    <main className="min-h-svh bg-surface lg:grid lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-brand p-12 text-white lg:sticky lg:top-0 lg:flex lg:h-svh">
        {/* Low-opacity photo for texture only; the solid brand ground carries contrast. */}
        <img src={classroom} alt="" className="absolute inset-0 size-full object-cover opacity-15" />
        <div aria-hidden="true" className="absolute inset-0 bg-brand/70" />

        <p className="relative flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <span aria-hidden="true" className="size-3 rounded-[4px] bg-white" />
          LessonFlow
        </p>

        <div className="relative max-w-md">
          <h2 className="text-3xl leading-tight font-semibold tracking-tight">{panelTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">{panelBody}</p>
          <ul className="mt-8 space-y-3">
            {panelPoints.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm text-white/90">
                <CircleCheck size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-white" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-white/70">{panelFooter}</p>
      </aside>

      <div className="flex min-h-svh flex-col bg-surface px-6 py-6 sm:px-10 lg:px-14 lg:py-10">
        <div className="flex min-h-11 items-center justify-between gap-3">{topBar}</div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">{children}</div>
      </div>
    </main>
  );
}
