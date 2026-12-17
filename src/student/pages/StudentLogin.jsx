import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";

import { GenerativeTree } from "@/components/ui/generative-tree";
import { FadeRise, Media, Meta, RevealText } from "../../components/editorial";

import useLanguage from "../../i18n/useLanguage";
import LanguageToggle from "../components/LanguageToggle";
import {
  findStudentByPhone,
  normalizePhone,
} from "../data/studentMockData";

export default function StudentLogin() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [showTree, setShowTree] = useState(() =>
    window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches
  );

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setShowTree(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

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
    <main className="flex min-h-svh flex-col bg-background px-5 sm:px-10 lg:px-16">
      <FadeRise as="header" className="flex items-baseline justify-between border-b border-foreground pt-6 pb-3">
        <Link to="/student" className="link-quiet text-[15px] font-medium tracking-tight">
          LessonFlow
        </Link>
        <LanguageToggle />
      </FadeRise>

      <div className="grid flex-1 gap-16 py-16 md:py-24 lg:grid-cols-12 lg:gap-6">
        <figure aria-hidden="true" className="hidden lg:col-span-5 lg:block">
          <Media ratio="aspect-[4/5]" className="bg-[#0a0a0a]">
            {showTree ? (
              <GenerativeTree
                className="media-fill"
                style={{ pointerEvents: "none" }}
                speed={0.65}
                particleAmount={0.5}
                hue={170}
                saturation={0}
              />
            ) : (
              <div className="media-fill bg-[radial-gradient(circle_at_50%_45%,#2a2a2a,#0a0a0a_70%)]" />
            )}
          </Media>
          <figcaption className="meta mt-3 flex justify-between">
            <span>Fig. 01 — Growth</span>
            <span>4:5</span>
          </figcaption>
        </figure>

        <section className="flex flex-col justify-between gap-16 lg:col-span-6 lg:col-start-7">
          <div>
            <Meta>01 — {t("studentPortal")}</Meta>
            <RevealText as="h1" className="display mt-8 text-5xl sm:text-7xl">
              {t("loginTitle")}
            </RevealText>
            <FadeRise delay={250}>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                {t("loginDescription")}
              </p>
            </FadeRise>
          </div>

          <FadeRise delay={350} className="max-w-md">
            {import.meta.env.DEV && (
              <p className="meta mb-10 border-y border-dashed border-border py-3 normal-case tracking-normal">
                {t("loginDevNotice")}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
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
                  className="field mt-2 text-2xl tracking-tight tabular-nums"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "student-login-error" : undefined}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    setError("");
                  }}
                />
              </label>

              {error && (
                <p id="student-login-error" role="alert" className="border-l border-destructive pl-4 text-sm text-destructive">
                  {error}
                </p>
              )}

              <button type="submit" className="btn w-full justify-between">
                {t("continue")}
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </form>

            <Link to="/student" className="meta link-quiet mt-8 inline-block text-foreground">
              {t("meetTeacher")} ↗
            </Link>
          </FadeRise>
        </section>
      </div>
    </main>
  );
}
