import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { FormAlert, FormSuccess, PasswordInput } from "../../components/AuthFields";
import useLanguage from "../../i18n/useLanguage";
import StudentAuthLayout from "../components/StudentAuthLayout";

const DEVELOPMENT_OTP = "123456";
const MODES = ["register", "reset"];

/**
 * Phone verification for registration and password reset.
 * Steps: code → (reset only) new password → done.
 */
export default function StudentOtp() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { state } = useLocation();
  const mode = state?.mode;
  const phone = state?.phone;

  const [step, setStep] = useState("code");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [passwordErrors, setPasswordErrors] = useState({});

  if (!MODES.includes(mode) || typeof phone !== "string") {
    return <Navigate to="/student/login" replace />;
  }

  function handleVerify(event) {
    event.preventDefault();
    if (otp !== DEVELOPMENT_OTP) {
      setError(t("incorrectCode"));
      return;
    }
    setStep(mode === "reset" ? "password" : "done");
  }

  function handleNewPassword(event) {
    event.preventDefault();
    const nextErrors = {};
    if (password.length < 8) nextErrors.password = t("passwordTooShort");
    if (confirm !== password) nextErrors.confirm = t("passwordsDoNotMatch");
    setPasswordErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    // Prototype: the new password is discarded until the backend stores it.
    setStep("done");
  }

  const backTo = mode === "register" ? "/student/register" : "/student/forgot-password";

  return (
    <StudentAuthLayout backTo={backTo} backLabelKey="changePhone">
      {step === "code" && (
        <>
          <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">{t("otpTitle")}</h1>
          <p className="mt-2 text-sm text-stone">{t("otpSentTo", { phone })}</p>

          {import.meta.env.DEV && (
            <p className="mt-6 rounded-lg border border-dashed border-hairline-strong bg-paper px-3.5 py-2.5 text-xs text-stone">
              {t("otpDevNotice")}
            </p>
          )}

          <form onSubmit={handleVerify} noValidate className="mt-6 space-y-5">
            <label htmlFor="otp" className="block">
              <span className="text-sm font-medium text-ink">{t("otpCode")}</span>
              <input
                id="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(event) => {
                  setOtp(event.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                placeholder="000000"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "otp-error" : undefined}
                className="field mt-1.5 min-h-14 text-center font-mono text-2xl tracking-[0.4em] tabular-nums sm:text-3xl"
              />
            </label>

            {error && <FormAlert id="otp-error">{error}</FormAlert>}

            <button type="submit" className="btn w-full">
              {t("verify")}
            </button>
          </form>

          <div className="mt-4 flex flex-col items-start">
            <button
              type="button"
              onClick={() => navigate(backTo)}
              className="-ml-2 inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-brand hover:underline"
            >
              ← {t("changePhone")}
            </button>
            <p className="text-xs text-stone">{t("resendUnavailable")}</p>
          </div>
        </>
      )}

      {step === "password" && (
        <>
          <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">{t("setNewPasswordTitle")}</h1>
          <p className="mt-2 text-sm text-stone">{t("setNewPasswordSubtitle")}</p>

          <form onSubmit={handleNewPassword} noValidate className="mt-6 space-y-5">
            <PasswordInput
              id="new-password"
              label={t("newPassword")}
              autoComplete="new-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setPasswordErrors((current) => ({ ...current, password: undefined }));
              }}
              showLabel={t("showPassword")}
              hint={t("passwordHint")}
              error={passwordErrors.password}
            />
            <PasswordInput
              id="confirm-new-password"
              label={t("confirmPassword")}
              autoComplete="new-password"
              value={confirm}
              onChange={(event) => {
                setConfirm(event.target.value);
                setPasswordErrors((current) => ({ ...current, confirm: undefined }));
              }}
              showLabel={t("showPassword")}
              error={passwordErrors.confirm}
            />
            <button type="submit" className="btn w-full">
              {t("savePassword")}
            </button>
          </form>
        </>
      )}

      {step === "done" && (
        <>
          <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
            {mode === "reset" ? t("setNewPasswordTitle") : t("otpTitle")}
          </h1>
          <div className="mt-6">
            <FormSuccess>{mode === "reset" ? t("passwordUpdated") : t("accountVerified")}</FormSuccess>
          </div>
          <Link to="/student/login" replace className="btn mt-6 w-full">
            {t("goToSignIn")}
          </Link>
        </>
      )}
    </StudentAuthLayout>
  );
}
