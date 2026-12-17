import { ArrowUpRight } from "lucide-react";
import { Tag } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import { subjectLabel } from "../lib/catalog";
import LockedContent from "./LockedContent";

/** Catalogue row inside a surface-card list: index · title + details · action. */
export default function MaterialCard({ material, paymentStatus, type, index = 0, onOpen }) {
  const { t } = useLanguage();
  const paymentLocked = material.requiresPayment && paymentStatus !== "paid";
  const typeLabel = t(type.toLowerCase());
  const details = [subjectLabel(t, material.subject), material.year, material.paperType].filter(Boolean).join(" · ");

  let accessTag = <Tag tone="info">{t("free")}</Tag>;
  if (material.requiresPayment) {
    accessTag = paymentLocked ? <Tag tone="warning">{t("locked")}</Tag> : <Tag tone="neutral">{t("premium")}</Tag>;
  }

  let action;
  if (!material.fileAvailable) {
    action = <Tag tone="neutral">{t("fileUnavailable")}</Tag>;
  } else if (paymentLocked) {
    action = <LockedContent reason={t("paymentRequiredFile")} />;
  } else {
    action = (
      <button type="button" onClick={() => onOpen?.(material)} className="btn btn-ghost min-h-11 px-4">
        {t("openMaterial", { type: typeLabel })}
        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
      </button>
    );
  }

  return (
    <li className="flex flex-col gap-3 border-b border-hairline px-4 py-4 transition-colors duration-150 last:border-b-0 hover:bg-surface-subtle/50 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex min-w-0 gap-4">
        <span className="pt-0.5 font-mono text-[11px] text-stone tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0">
          <h2 className="text-base font-medium text-ink">{material.title}</h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-sm text-stone">{details}</p>
            {accessTag}
          </div>
        </div>
      </div>
      <div className="shrink-0 pl-8 sm:max-w-sm sm:pl-0">{action}</div>
    </li>
  );
}
