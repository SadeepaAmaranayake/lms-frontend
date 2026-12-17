import useLanguage from "../../i18n/useLanguage";

export default function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();
  const option = (code, label) => (
    <button
      type="button"
      onClick={() => setLanguage(code)}
      aria-pressed={language === code}
      className={`meta link-quiet ${language === code ? "text-foreground" : ""}`}
    >
      {label}
    </button>
  );

  return (
    <div role="group" aria-label={t("languageLabel")} className="inline-flex items-baseline gap-2">
      {option("en", "EN")}
      <span className="meta" aria-hidden="true">/</span>
      {option("si", "සිං")}
    </div>
  );
}
