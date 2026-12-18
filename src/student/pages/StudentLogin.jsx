import { MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { FormAlert, IconInput, PasswordInput } from "../../components/AuthFields";
import useLanguage from "../../i18n/useLanguage";
import StudentAuthLayout from "../components/StudentAuthLayout";
import { PROTOTYPE_STUDENT_PASSWORD, findStudentByIdentifier } from "../data/studentMockData";

export default function StudentLogin() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!identifier.trim()) nextErrors.identifier = t("identifierRequired");
    if (!password) nextErrors.password = t("passwordRequired");
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Prototype check: swaps to POST /api/auth/login in Backend Module 1.
    const student = findStudentByIdentifier(identifier);
    if (!student || password !== PROTOTYPE_STUDENT_PASSWORD) {
      setError(t("invalidCredentials"));
      return;
    }

    sessionStorage.setItem("student-authenticated", "true");
    sessionStorage.setItem("student-id", student.id);
    sessionStorage.setItem("student-phone", student.phone);
    sessionStorage.removeItem("pending-student-id");
    navigate("/student/dashboard", { replace: true });
  }

  function clearErrors(name) {
    setError("");
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
  }

  return (
    <StudentAuthLayout>
      <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">{t("welcomeBack")}</h1>
      <p className="mt-2 text-sm text-stone">{t("signInSubtitle")}</p>

      {import.meta.env.DEV && (
        <p className="mt-6 rounded-lg border border-dashed border-hairline-strong bg-paper px-3.5 py-2.5 text-xs text-stone">
          {t("loginPasswordDevNotice")}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <IconInput
          id="student-identifier"
          label={t("identifierLabel")}
          icon={Phone}
          type="text"
          inputMode="email"
          autoComplete="username"
          placeholder={t("identifierPlaceholder")}
          value={identifier}
          onChange={(event) => {
            setIdentifier(event.target.value);
            clearErrors("identifier");
          }}
          hint={t("identifierHelp")}
          error={fieldErrors.identifier}
        />

        <PasswordInput
          id="student-password"
          label={t("password")}
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            clearErrors("password");
          }}
          showLabel={t("showPassword")}
          error={fieldErrors.password}
          labelAside={
            <Link
              to="/student/forgot-password"
              className="-my-3 inline-flex min-h-11 items-center text-sm font-medium text-brand hover:underline"
            >
              {t("forgotPassword")}
            </Link>
          }
        />

        {error && <FormAlert id="student-login-error">{error}</FormAlert>}

        <button type="submit" className="btn w-full">
          {t("signIn")}
        </button>
        <Link to="/student/register" className="btn btn-ghost w-full">
          {t("createAccount")}
        </Link>
      </form>

      <p className="mt-6 flex items-start gap-2.5 rounded-lg border-l-2 border-[var(--brand-highlight)] bg-paper px-4 py-3 text-sm text-stone">
        <MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
        {t("supportCallout")}
      </p>
    </StudentAuthLayout>
  );
}
