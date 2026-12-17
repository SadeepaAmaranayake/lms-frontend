import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Navigate, useNavigate } from "react-router";
import { FadeRise, Meta, RevealText } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import PublicTopBar from "../components/PublicTopBar";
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
    navigate("/student/dashboard", { replace: true });
  }

  return (
    <main className="stage flex min-h-svh flex-col bg-paper">
      <PublicTopBar />

      <div className="mx-auto grid w-full max-w-[1400px] flex-1 gap-10 px-5 py-10 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-16 lg:py-16">
        <section className="lg:col-span-6">
          <Meta>02 — {t("studentPortal")}</Meta>
          <RevealText as="h1" className="display mt-6 text-[clamp(2.5rem,5vw,4.5rem)]">
            {t("otpTitle")}
          </RevealText>
          <FadeRise delay={250}>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-stone">{t("otpDescription", { phone })}</p>
          </FadeRise>
        </section>

        <FadeRise
          delay={350}
          as="section"
          className="border border-hairline border-t-2 border-t-brand bg-surface h-fit max-w-md p-6 sm:p-8 lg:col-span-5 lg:col-start-8 lg:self-center"
        >
          {/* Development only: Vite strips this block from production builds. */}
          {import.meta.env.DEV && (
            <p className="mb-6 border border-dashed border-hairline px-3.5 py-2.5 text-xs text-stone">
              {t("otpDevNotice")}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
                  setOtp(event.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                placeholder="000000"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "otp-error" : undefined}
                className="field mt-2 min-h-14 text-center font-mono text-2xl tracking-[0.4em] tabular-nums sm:text-3xl"
              />
            </label>

            {error && (
              <p
                id="otp-error"
                role="alert"
                className="border-l-2 border-danger bg-danger-soft px-3.5 py-2.5 text-sm text-danger"
              >
                {error}
              </p>
            )}

            <button type="submit" className="btn w-full justify-between">
              {t("verify")}
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-4 flex flex-col items-start border-t border-hairline pt-2">
            <button
              type="button"
              onClick={() => navigate("/student/login")}
              className="meta -ml-2 inline-flex min-h-11 items-center px-2 text-ink transition-colors duration-150 hover:text-brand"
            >
              ← {t("changePhone")}
            </button>
            <p className="meta">{t("resendUnavailable")}</p>
          </div>
        </FadeRise>
      </div>
    </main>
  );
}
