import { ArrowUpRight } from "lucide-react";
import { FadeRise, Meta } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";

/** Catalogue row: index · title + details · availability / action. */
export default function MaterialCard({ material, paymentStatus, type, index = 0 }) {
  const { t } = useLanguage();
  const paymentLocked = material.requiresPayment && paymentStatus !== "paid";

  let message = null;
  if (paymentLocked) message = t("paymentRequiredFile");
  if (!material.fileAvailable) message = t("fileUnavailable");
  const typeLabel = t(type.toLowerCase());
  const details = [material.subject, material.year, material.paperType].filter(Boolean).join(" · ");

  return (
    <FadeRise
      as="li"
      delay={index * 60}
      className="group grid grid-cols-[3rem_1fr] gap-x-4 gap-y-4 border-b border-border py-8 md:grid-cols-12 md:items-baseline md:gap-6 md:py-10"
    >
      <Meta className="text-foreground md:col-span-1">{String(index + 1).padStart(2, "0")}</Meta>

      <div className="min-w-0 md:col-span-6">
        <h2 className="display text-3xl transition-transform duration-700 ease-inertia group-hover:translate-x-2 md:text-5xl">
          {material.title}
        </h2>
        <Meta className="mt-3">
          {typeLabel} — {details}
        </Meta>
      </div>

      <div className="col-start-2 md:col-span-5 md:col-start-8 md:justify-self-end md:text-right">
        {message ? (
          <p className="max-w-xs text-sm text-muted-foreground md:ml-auto">{message}</p>
        ) : (
          <button
            type="button"
            onClick={() => window.alert(t("materialAlert"))}
            className="meta link-quiet inline-flex items-center gap-2 text-foreground"
          >
            {t("openMaterial", { type: typeLabel })}
            <ArrowUpRight size={12} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </FadeRise>
  );
}
