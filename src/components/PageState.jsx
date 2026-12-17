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
      <div className="border-y border-border py-20">
        <Meta className="inline-flex items-center gap-3 text-foreground">
          <span className="size-1.5 animate-pulse bg-foreground" />
          {t("loading")}…
        </Meta>
      </div>
    );
  }

  const [titleKey, messageKey] = stateKeys[state] ?? stateKeys.error;

  return (
    <div className="fade-rise border-y border-border py-20">
      <Meta>{state.replace("-", " ")}</Meta>
      <h2 className="display mt-6 text-3xl md:text-5xl">{t(titleKey)}</h2>
      <p className="mt-4 max-w-md text-muted-foreground">{t(messageKey)}</p>

      {(state === "error" || state === "offline") && onRetry && (
        <button type="button" onClick={onRetry} className="btn mt-8">
          {t("tryAgain")}
        </button>
      )}
    </div>
  );
}
