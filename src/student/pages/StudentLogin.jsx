import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";

import StudioPlate from "../../components/StudioPlate";
import { FadeRise, Meta, RevealText } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import PublicTopBar from "../components/PublicTopBar";
import { findStudentByPhone, normalizePhone } from "../data/studentMockData";

export default function StudentLogin() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const cleanedPhone = normalizePhone(phone);

    if (!/^07\d{8}$/.test(cleanedPhone)) {
      setError(t("invalidPhone"));
      return;
    }

    const student = findStudentByPhone(cleanedPhone);

    if (!student) {
      setError(t("accountNotFound"));
      return;
    }

    sessionStorage.setItem("student-phone", cleanedPhone);
    sessionStorage.setItem("pending-student-id", student.id);
    navigate("/student/otp");
  }

  return (
    <main className="stage flex min-h-svh flex-col bg-paper">
      <PublicTopBar />

      <div className="mx-auto grid w-full max-w-[1400px] flex-1 gap-10 px-5 py-10 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-16 lg:py-16">
        <FadeRise className="hidden lg:col-span-5 lg:block">
          <StudioPlate index="01" caption={t("studentPortal")} className="aspect-[4/5]" />
        </FadeRise>

        <section className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7 lg:justify-center">
          <div>
            <Meta>01 — {t("studentPortal")}</Meta>
            <RevealText as="h1" className="display mt-6 text-[clamp(2.5rem,5vw,4.5rem)]">
              {t("loginTitle")}
            </RevealText>
            <FadeRise delay={250}>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-stone">{t("loginDescription")}</p>
            </FadeRise>
          </div>

          <FadeRise delay={350} className="border border-hairline border-t-2 border-t-brand bg-surface max-w-md p-6 sm:p-8">
            {import.meta.env.DEV && (
              <p className="mb-6 border border-dashed border-hairline px-3.5 py-2.5 text-xs text-stone">
                {t("loginDevNotice")}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <label htmlFor="student-phone" className="block">
                <span className="meta">{t("phoneNumber")}</span>
                <input
                  id="student-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  placeholder="0771234567"
                  className="field mt-2 min-h-12 text-xl tracking-tight tabular-nums"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "student-login-error" : undefined}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    setError("");
                  }}
                />
              </label>

              {error && (
                <p
                  id="student-login-error"
                  role="alert"
                  className="border-l-2 border-danger bg-danger-soft px-3.5 py-2.5 text-sm text-danger"
                >
                  {error}
                </p>
              )}

              <button type="submit" className="btn w-full justify-between">
                {t("continue")}
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </form>

            <Link
              to="/student"
              className="meta mt-4 -ml-2 inline-flex min-h-11 items-center px-2 text-ink transition-colors duration-150 hover:text-brand"
            >
              ← {t("meetTeacher")}
            </Link>
          </FadeRise>
        </section>
      </div>
    </main>
  );
}
