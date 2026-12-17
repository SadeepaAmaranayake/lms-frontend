import useLanguage from "../../i18n/useLanguage";

export default function LockedContent({ reason }) {
  const { t } = useLanguage();

  return (
    <div className="border-l border-foreground pl-4">
      <p className="meta text-foreground">{t("contentLocked")}</p>
      <p className="mt-1 text-sm text-muted-foreground">{reason ?? t("defaultLockedReason")}</p>
    </div>
  );
}
