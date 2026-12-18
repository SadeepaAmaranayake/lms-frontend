import { Download, ShieldCheck } from "lucide-react";
import Drawer from "../../components/Drawer";
import { Meta } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import { maskPhone } from "../data/studentMockData";
import { subjectLabel } from "../lib/catalog";
import useRetained from "../lib/useRetained";

/* Widths of the placeholder outline lines: a heading, then paragraph blocks. */
const OUTLINE = [
  ["w-2/5", "h-3"],
  ["w-full", "h-2"],
  ["w-11/12", "h-2"],
  ["w-4/5", "h-2"],
  ["w-1/3", "h-3 mt-4"],
  ["w-full", "h-2"],
  ["w-10/12", "h-2"],
  ["w-3/5", "h-2"],
];

/** Protected document inspector. File bytes arrive later as a signed, expiring URL. */
export default function MaterialPreviewDrawer({ material, type, student, onClose }) {
  const { t } = useLanguage();
  const shown = useRetained(material);

  if (!shown) return null;

  const typeLabel = t(type.toLowerCase());
  const subject = subjectLabel(t, shown.subject);
  const details = [typeLabel, shown.year, shown.paperType].filter(Boolean).join(" · ");
  const maskedPhone = maskPhone(student.phone);
  const watermark = `${student.id} · ${maskedPhone}`;

  return (
    <Drawer
      open={Boolean(material)}
      onClose={onClose}
      width="lg"
      eyebrow={`${typeLabel} · ${subject}`}
      title={shown.title}
      description={t("materialDetails", { grade: shown.grade, details })}
      footer={
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" onClick={onClose} className="btn btn-ghost">
            {t("close")}
          </button>
          <button type="button" disabled className="btn cursor-not-allowed opacity-60">
            <Download size={16} strokeWidth={1.5} aria-hidden="true" />
            {t("signedDownloadPending")}
          </button>
        </div>
      }
    >
      <p className="flex items-start gap-2 rounded-lg border border-info-border bg-info-soft px-4 py-3 text-xs leading-relaxed text-info">
        <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" className="mt-px shrink-0" />
        {t("watermarkNotice", { name: student.fullName, phone: maskedPhone })}
      </p>

      <figure className="relative mt-5 flex min-h-[320px] flex-col justify-between overflow-hidden rounded-xl border border-hairline bg-paper p-6 sm:p-8">
        <div>
          <Meta>{t("previewPage")}</Meta>
          <div aria-hidden="true" className="mt-6 space-y-2.5">
            {OUTLINE.map(([width, height], index) => (
              <div key={index} className={`rounded-full bg-hairline ${width} ${height}`} />
            ))}
          </div>
        </div>

        {/* Diagonal forensic watermark: decorative, never selectable or clickable. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid place-items-center select-none"
        >
          <div className="-rotate-[24deg] space-y-10 text-center font-mono text-sm whitespace-nowrap text-ink/10">
            <p>{watermark}</p>
            <p>{watermark}</p>
            <p>{watermark}</p>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 rounded-md border border-hairline bg-surface px-2 py-1 font-mono text-[10px] text-stone select-none"
        >
          {watermark}
        </span>

        <figcaption className="relative mt-8 border-t border-hairline pt-4 text-sm text-stone">
          {t("signedDeliveryNote")}
        </figcaption>
      </figure>
    </Drawer>
  );
}
