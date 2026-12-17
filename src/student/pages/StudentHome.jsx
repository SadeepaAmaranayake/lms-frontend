import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";

import teacherProfile from "../../assets/teacher-profile.jpg";
import teacherClassroom from "../../assets/teacher-classroom.jpg";
import { FadeRise, Media, Meta, RevealText, Section } from "../../components/editorial";
import { YEAR } from "@/lib/format";
import useLanguage from "../../i18n/useLanguage";
import LanguageToggle from "../components/LanguageToggle";

export default function StudentHome({ embedded = false }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const signedIn = sessionStorage.getItem("student-authenticated") === "true";

  function handleContinue() {
    navigate(signedIn ? "/student/dashboard" : "/student/login");
  }

  const Main = embedded ? "div" : "main";
  const frame = embedded ? "" : "mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16";

  return (
    <div className={embedded ? "" : "min-h-screen bg-background"}>
      {!embedded && (
        <header className="border-b border-border">
          <div className={`flex h-14 items-center justify-between ${frame}`}>
            <Link to="/student" className="text-[15px] font-medium tracking-tight">
              LessonFlow
            </Link>
            <div className="flex items-center gap-8">
              <Meta className="hidden sm:block">6.9271° N, 79.8612° E</Meta>
              <LanguageToggle />
            </div>
          </div>
        </header>
      )}

      <Main className={frame}>
        {/* 01 — Hero: oversized type left, locked 4:5 portrait right */}
        <section className={embedded ? "pb-16 md:pb-24" : "py-16 md:py-24 lg:py-32"}>
          <FadeRise className="flex items-baseline justify-between gap-6 border-b border-foreground pb-3">
            <Meta className="text-foreground">01 — {t("teacherWelcome")}</Meta>
            <Meta>01 / {YEAR}</Meta>
          </FadeRise>

          <div className="mt-12 grid gap-16 md:mt-16 lg:grid-cols-12 lg:gap-6">
            <div className="flex flex-col justify-between gap-16 lg:col-span-7">
              <RevealText as="h1" className="display text-6xl sm:text-7xl xl:text-[8.5rem]">
                {t("meetTeacher")}
              </RevealText>

              <FadeRise delay={350} className="grid gap-8 sm:grid-cols-7 sm:gap-6">
                <div className="sm:col-span-3">
                  <h2 className="text-2xl leading-tight font-medium tracking-tight">{t("teacherName")}</h2>
                  <Meta className="mt-2">{t("teacherSubject")}</Meta>
                </div>
                <div className="sm:col-span-4">
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{t("teacherDescription")}</p>
                  <button type="button" className="btn mt-8" onClick={handleContinue}>
                    {signedIn ? t("openDashboard") : t("continueToLogin")}
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </FadeRise>
            </div>

            <figure className="group lg:col-span-4 lg:col-start-9">
              <Media src={teacherProfile} alt={t("teacherName")} ratio="aspect-[4/5]" delay={150} />
              <figcaption className="meta mt-3 flex justify-between gap-4">
                <span>Fig. 01 — {t("teacherName")}</span>
                <span>4:5</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 02 — Approach */}
        <Section index="02" label={t("teacherApproachTitle")} className={embedded ? "" : "lg:py-32"}>
          <div className="grid gap-10 lg:grid-cols-9 lg:gap-6">
            <RevealText as="h2" className="display text-4xl md:text-6xl lg:col-span-6">
              {t("teacherApproachDescription")}
            </RevealText>
          </div>
        </Section>

        {/* 03 — Classes, wide 16:9 plate offset to the right */}
        <Section index="03" label={t("teacherClassesTitle")} className={embedded ? "" : "lg:py-32"}>
          <div className="grid gap-10 lg:grid-cols-9 lg:gap-6">
            <FadeRise className="lg:col-span-3">
              <p className="text-[15px] leading-relaxed text-muted-foreground">{t("teacherClassesDescription")}</p>
            </FadeRise>
            <figure className="group lg:col-span-6">
              <Media src={teacherClassroom} alt={t("teacherClassesTitle")} ratio="aspect-[16/9]" delay={100} />
              <figcaption className="meta mt-3 flex justify-between gap-4">
                <span>Fig. 02 — {t("teacherClassesTitle")}</span>
                <span>16:9</span>
              </figcaption>
            </figure>
          </div>
        </Section>
      </Main>

      {!embedded && (
        <footer className="border-t border-border">
          <div className={`flex items-baseline justify-between py-5 ${frame}`}>
            <Meta>LessonFlow © {YEAR}</Meta>
            <Meta>Grades 06 — 13</Meta>
          </div>
        </footer>
      )}
    </div>
  );
}
