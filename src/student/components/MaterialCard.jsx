import { ArrowUpRight } from "lucide-react";
import { FadeRise, Meta } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";

export default function MaterialCard({ material, paymentStatus, type, index = 0 }) {
  const { t } = useLanguage();
  const paymentLocked = material.requiresPayment && paymentStatus !== "paid";

  let message = null;
  if (paymentLocked) message = t("paymentRequiredFile");
  if (!material.fileAvailable) message = t("fileUnavailable");
  const typeLabel = t(type.toLowerCase());
  const details = [material.subject, material.year, material.paperType].filter(Boolean).join(" · ");

  return (
    <FadeRise as="article" delay={index * 60} className="flex flex-col border-t border-foreground pt-4">
      <div className="flex items-baseline justify-between gap-4">
        <Meta className="text-foreground">
          {String(index + 1).padStart(2, "0")} — {typeLabel}
        </Meta>
        {message && <Meta>●</Meta>}
      </div>
      <h2 className="display mt-8 text-3xl md:text-4xl">{material.title}</h2>
      <Meta className="mt-3">{details}</Meta>

      <div className="mt-8 border-t border-border pt-4">
        {message ? (
          <p className="text-sm text-muted-foreground">{message}</p>
        ) : (
          <button
            type="button"
            onClick={() => window.alert(t("materialAlert"))}
            className="meta link-quiet group inline-flex items-center gap-2 text-foreground"
          >
            {t("openMaterial", { type: typeLabel })}
            <ArrowUpRight size={12} strokeWidth={1.5} className="transition-transform duration-700 ease-inertia group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        )}
      </div>
    </FadeRise>
  );
}
