import { Lock } from "lucide-react";
import { Link } from "react-router";
import useLanguage from "../../i18n/useLanguage";

/** Compact payment lock: reason plus an optional route to resolve it. */
export default function LockedContent({ reason, showPaymentLink = true }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-warning-border bg-warning-soft px-3.5 py-2.5 text-xs text-warning">
      <Lock size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
      <p className="min-w-0 flex-1">
        <span className="sr-only">{t("contentLocked")}: </span>
        {reason ?? t("defaultLockedReason")}
      </p>
      {showPaymentLink && (
        // -my-2.5 keeps a 44px hit area without making the notice taller.
        <Link
          to="/student/payments"
          className="-my-2.5 inline-flex min-h-11 items-center font-medium whitespace-nowrap underline-offset-2 hover:underline"
        >
          {t("resolvePayment")} →
        </Link>
      )}
    </div>
  );
}
