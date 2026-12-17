import { ArrowUpRight } from "lucide-react";
import { FadeRise, Meta } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";

export default function ClassCard({ classItem, onJoin, delay = 0 }) {
  const { t } = useLanguage();

  return (
    <FadeRise as="article" delay={delay} className="border-t border-foreground pt-4">
      <div className="flex items-baseline justify-between gap-4">
        <Meta className="text-foreground">{t("grade", { grade: classItem.grade })}</Meta>
        <Meta>{classItem.date}</Meta>
      </div>
      <h2 className="display mt-8 text-4xl md:text-5xl">{classItem.subject}</h2>
      <p className="mt-3 text-muted-foreground">{classItem.teacher}</p>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-border pt-4">
        <Meta>{classItem.time}</Meta>
        {classItem.zoomAvailable ? (
          <button
            type="button"
            onClick={() => onJoin(classItem)}
            className="meta link-quiet group inline-flex items-center gap-2 text-foreground"
          >
            {t("openZoom")}
            <ArrowUpRight size={12} strokeWidth={1.5} className="transition-transform duration-700 ease-inertia group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        ) : (
          <Meta>{t("zoomUnavailable")}</Meta>
        )}
      </div>
    </FadeRise>
  );
}
