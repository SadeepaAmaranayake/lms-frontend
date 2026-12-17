import { Video } from "lucide-react";
import { Meta, Tag } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import { subjectLabel } from "../lib/catalog";

export default function ClassCard({ classItem, onJoin }) {
  const { t } = useLanguage();

  return (
    <article className="surface-card flex flex-col p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Meta className="text-ink">
          {t("grade", { grade: classItem.grade })} · <span className="tabular-nums">{classItem.date}</span>
        </Meta>
        {classItem.zoomAvailable ? (
          <Tag tone="success">{t("liveNow")}</Tag>
        ) : (
          <Tag tone="neutral">{t("upcoming")}</Tag>
        )}
      </div>

      <h2 className="mt-4 text-xl font-medium tracking-tight text-ink">{subjectLabel(t, classItem.subject)}</h2>
      <p className="mt-1 text-sm text-stone">{classItem.teacher}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
        <span className="text-sm font-medium text-ink tabular-nums">{classItem.time}</span>
        {classItem.zoomAvailable ? (
          <button type="button" onClick={() => onJoin(classItem)} className="btn">
            <Video size={16} strokeWidth={1.5} aria-hidden="true" />
            {t("joinClass")}
          </button>
        ) : (
          <Tag tone="neutral">{t("linkNotReady")}</Tag>
        )}
      </div>
    </article>
  );
}
