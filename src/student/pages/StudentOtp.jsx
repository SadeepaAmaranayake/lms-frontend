import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Navigate, useNavigate } from "react-router";
import { FadeRise, Meta, RevealText } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import LanguageToggle from "../components/LanguageToggle";
import { getStudentById } from "../data/studentMockData";

const DEVELOPMENT_OTP = "123456";

export default function StudentOtp() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const phone = sessionStorage.getItem("student-phone");
  const pendingStudentId = sessionStorage.getItem("pending-student-id");
  const student = getStudentById(pendingStudentId);

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  if (!phone || !student) {
    return <Navigate to="/student/login" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (otp !== DEVELOPMENT_OTP) {
      setError(t("incorrectCode"));
      return;
    }

    sessionStorage.setItem("student-authenticated", "true");
    sessionStorage.setItem("student-id", student.id);
    sessionStorage.removeItem("pending-student-id");
    navigate("/student/teacher", { replace: true });
  }

  return (
    <main className="flex min-h-svh flex-col bg-background px-5 sm:px-10 lg:px-16">
      <FadeRise as="header" className="flex items-baseline justify-between border-b border-foreground pt-6 pb-3">
        <span className="text-[15px] font-medium tracking-tight">LessonFlow</span>
        <LanguageToggle />
      </FadeRise>

      <div className="grid flex-1 gap-16 py-16 md:py-24 lg:grid-cols-12 lg:gap-6">
        <section className="lg:col-span-6">
          <Meta>02 — {t("studentPortal")}</Meta>
          <RevealText as="h1" className="display mt-8 text-5xl sm:text-7xl">
            {t("otpTitle")}
          </RevealText>
          <FadeRise delay={250}>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              {t("otpDescription", { phone })}
            </p>
          </FadeRise>
        </section>

        <FadeRise delay={350} as="section" className="max-w-md lg:col-span-4 lg:col-start-9 lg:self-end">
          <p className="meta mb-10 border-y border-dashed border-border py-3 normal-case tracking-normal">
            {t("otpDevNotice")}
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <label htmlFor="otp" className="block">
              <span className="meta">{t("otpCode")}</span>
              <input
                id="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(event) => {
                  const value = event.target.value.replace(/\D/g, "");
                  setOtp(value);
                  setError("");
                }}
                placeholder="000000"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "otp-error" : undefined}
                className="field mt-2 font-mono text-4xl tracking-[0.4em] tabular-nums"
              />
            </label>

            {error && (
              <p id="otp-error" role="alert" className="border-l border-destructive pl-4 text-sm text-destructive">
                {error}
              </p>
            )}

            <button type="submit" className="btn w-full justify-between">
              {t("verify")}
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>

            <div className="flex flex-col items-start gap-3 border-t border-border pt-4">
              <button type="button" onClick={() => navigate("/student/login")} className="meta link-quiet text-foreground">
                ← {t("changePhone")}
              </button>
              <button type="button" disabled className="meta cursor-not-allowed opacity-60">
                {t("resendUnavailable")}
              </button>
            </div>
          </form>
        </FadeRise>
      </div>
    </main>
  );
}
