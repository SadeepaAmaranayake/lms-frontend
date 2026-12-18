import useLanguage from "../i18n/useLanguage";
import { Meta } from "./editorial";

const stateKeys = {
  error: ["errorTitle", "errorMessage"],
  offline: ["offlineTitle", "offlineMessage"],
  unauthorized: ["unauthorizedTitle", "unauthorizedMessage"],
  empty: ["emptyTitle", "emptyMessage"],
  "no-results": ["noResultsTitle", "noResultsMessage"],
  "payment-required": ["paymentRequiredTitle", "paymentRequiredMessage"],
  "file-unavailable": ["fileUnavailableTitle", "fileUnavailableMessage"],
};

export default function PageState({ state = "success", onRetry, children }) {
  const { t } = useLanguage();

  if (state === "success") {
    return children;
  }

  if (state === "loading") {
    return (
      <div className="surface-card px-6 py-16 text-center">
        <Meta className="inline-flex items-center gap-3 text-ink">
          <span className="size-2 animate-pulse rounded-full bg-brand" />
          {t("loading")}…
        </Meta>
      </div>
    );
  }

  const [titleKey, messageKey] = stateKeys[state] ?? stateKeys.error;

  return (
    <div className="fade-rise surface-card px-6 py-14 text-center">
      <h2 className="text-xl font-semibold tracking-tight text-ink">{t(titleKey)}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-stone">{t(messageKey)}</p>

      {(state === "error" || state === "offline") && onRetry && (
        <button type="button" onClick={onRetry} className="btn mt-6">
          {t("tryAgain")}
        </button>
      )}
    </div>
  );
}
