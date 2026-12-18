import { CircleCheck, TriangleAlert } from "lucide-react";
import Modal from "../../components/Modal";
import useLanguage from "../../i18n/useLanguage";
import { subjectLabel } from "../lib/catalog";
import useRetained from "../lib/useRetained";

/** Live-class join sheet: metadata, grade check and just-in-time link notice. */
export default function ZoomJoinModal({ classItem, student, onClose }) {
  const { t } = useLanguage();
  const shown = useRetained(classItem);

  if (!shown) return null;

  const gradeMatches = shown.grade === student.grade;
  const subject = subjectLabel(t, shown.subject);
  const rows = [
    [t("subject"), subject],
    [t("teacher"), shown.teacher],
    [t("gradeLabel"), t("grade", { grade: shown.grade })],
    [t("date"), shown.date],
    [t("time"), shown.time],
  ];

  return (
    <Modal
      open={Boolean(classItem)}
      onClose={onClose}
      size="sm"
      title={t("zoomModalTitle")}
      description={t("zoomModalDescription", { subject, teacher: shown.teacher })}
    >
      <dl className="overflow-hidden rounded-lg border border-hairline">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 border-b border-hairline px-4 py-2.5 last:border-b-0">
            <dt className="meta self-center">{label}</dt>
            <dd className="text-sm text-ink tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <p
        className={`mt-4 flex items-start gap-2 text-sm ${gradeMatches ? "text-success" : "text-warning"}`}
      >
        {gradeMatches ? (
          <CircleCheck size={16} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0" />
        ) : (
          <TriangleAlert size={16} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0" />
        )}
        {gradeMatches
          ? t("gradeCheckPassed", { grade: shown.grade })
          : t("gradeCheckFailed", { grade: shown.grade })}
      </p>
      <p className="mt-2 text-sm text-stone">{t("scheduledFor", { date: shown.date, time: shown.time })}</p>

      <p className="mt-4 rounded-lg border border-info-border bg-info-soft px-4 py-3 text-xs leading-relaxed text-info">
        {t("zoomReadiness")}
      </p>

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button type="button" onClick={onClose} className="btn btn-ghost">
          {t("close")}
        </button>
        <button type="button" disabled className="btn cursor-not-allowed opacity-60">
          {t("joinOpensSoon")}
        </button>
      </div>
    </Modal>
  );
}
