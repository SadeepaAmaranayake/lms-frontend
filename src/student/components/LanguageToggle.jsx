import useLanguage from "../../i18n/useLanguage";

/**
 * EN / සිං switch. `touch` gives each option a 44px hit area for the
 * workspace bars; the default stays compact for the login pages.
 */
export default function LanguageToggle({ touch = false }) {
  const { language, setLanguage, t } = useLanguage();
  const option = (code, label) => (
    <button
      type="button"
      onClick={() => setLanguage(code)}
      aria-pressed={language === code}
      className={
        touch
          ? `meta inline-flex min-h-11 items-center px-2 transition-colors duration-150 hover:text-ink ${
              language === code ? "text-ink" : ""
            }`
          : `meta link-quiet ${language === code ? "text-foreground" : ""}`
      }
    >
      {label}
    </button>
  );

  return (
    <div
      role="group"
      aria-label={t("languageLabel")}
      className={touch ? "inline-flex items-center" : "inline-flex items-baseline gap-2"}
    >
      {option("en", "EN")}
      <span className="meta" aria-hidden="true">/</span>
      {option("si", "සිං")}
    </div>
  );
}
