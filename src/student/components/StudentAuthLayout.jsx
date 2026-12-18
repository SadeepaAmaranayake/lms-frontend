import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import AuthSplit from "../../components/AuthSplit";
import useLanguage from "../../i18n/useLanguage";
import LanguageToggle from "./LanguageToggle";

/** Shared shell for student sign-in, register, forgot password and OTP. */
export default function StudentAuthLayout({ backTo = "/student", backLabelKey = "backToHome", children }) {
  const { t } = useLanguage();

  return (
    <AuthSplit
      panelTitle={t("authPanelTitle")}
      panelBody={t("authPanelBody")}
      panelPoints={[t("authPanelPoint1"), t("authPanelPoint2"), t("authPanelPoint3")]}
      panelFooter="Grades 6–13 · EN / සිං"
      topBar={
        <>
          <Link
            to={backTo}
            className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-stone transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            {t(backLabelKey)}
          </Link>
          <LanguageToggle touch />
        </>
      }
    >
      {children}
    </AuthSplit>
  );
}
