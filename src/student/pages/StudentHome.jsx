import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";

import teacherProfile from "../../assets/teacher-profile.jpg";
import teacherClassroom from "../../assets/teacher-classroom.jpg";
import { FadeRise, Media, Meta, RevealText, Section, Tag } from "../../components/editorial";
import { YEAR } from "@/lib/format";
import useLanguage from "../../i18n/useLanguage";
import PublicTopBar from "../components/PublicTopBar";
import { studentCourses } from "../data/studentMockData";
import { formatLkr, subjectLabel } from "../lib/catalog";

const HIGHLIGHTS = [
  ["highlightGradesTitle", "highlightGradesBody"],
  ["highlightLibraryTitle", "highlightLibraryBody"],
  ["highlightPaymentsTitle", "highlightPaymentsBody"],
];

const FRAME = "mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16";

/**
 * Public teacher showcase (/student) and the embedded About Teacher page
 * (/student/teacher). Only the public version is a .stage, so its reveals
 * are slow and scroll-gated; embedded it renders like any workspace page.
 */
export default function StudentHome({ embedded = false }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const signedIn = sessionStorage.getItem("student-authenticated") === "true";
  const Main = embedded ? "div" : "main";

  return (
    <div className={embedded ? "" : "stage min-h-screen overflow-x-clip bg-paper"}>
      {!embedded && (
        <PublicTopBar
          sticky
          action={
            <Link to={signedIn ? "/student/dashboard" : "/student/login"} className="btn px-4 text-xs">
              {signedIn ? t("dashboard") : t("signIn")}
            </Link>
          }
        />
      )}

      <Main className={embedded ? "" : FRAME}>
        {/* 01 — Hero: oversized type left, locked 4:5 portrait right */}
        <section className={embedded ? "pb-16" : "pt-10 pb-16 md:pt-16 md:pb-24"}>
          <FadeRise className="flex items-baseline justify-between gap-6 border-b border-ink pb-3">
            <Meta className="text-ink">01 — {t("teacherWelcome")}</Meta>
            <Meta>01 / {YEAR}</Meta>
          </FadeRise>

          <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-6">
            <div className="flex flex-col justify-between gap-12 lg:col-span-7">
              <RevealText as="h1" className="display text-[clamp(2.75rem,6vw,5.75rem)]">
                {t("meetTeacher")}
              </RevealText>

              <FadeRise delay={350} className="grid gap-8 sm:grid-cols-7 sm:gap-6">
                <div className="sm:col-span-3">
                  <h2 className="text-2xl leading-tight font-medium tracking-tight text-ink">{t("teacherName")}</h2>
                  <Meta className="mt-2">{t("teacherSubject")}</Meta>
                </div>
                <div className="sm:col-span-4">
                  <p className="text-[15px] leading-relaxed text-stone">{t("teacherDescription")}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="btn"
                      onClick={() => navigate(signedIn ? "/student/dashboard" : "/student/login")}
                    >
                      {signedIn ? t("openDashboard") : t("continueToLogin")}
                      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    {embedded ? (
                      <Link to="/student/courses" className="btn btn-ghost">
                        {t("viewCourses")}
                      </Link>
                    ) : (
                      <a href="#courses-preview" className="btn btn-ghost">
                        {t("viewCourses")}
                      </a>
                    )}
                  </div>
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

          {/* Program highlights: 1px hairline bento */}
          <ul
            aria-label={t("highlightsLabel")}
            className="mt-10 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-3"
          >
            {HIGHLIGHTS.map(([titleKey, bodyKey], index) => (
              <FadeRise as="li" key={titleKey} delay={index * 80} className="bg-surface p-5 sm:p-6">
                <Meta className="text-ink">
                  0{index + 1} / {t(titleKey)}
                </Meta>
                <p className="mt-3 text-sm leading-relaxed text-stone">{t(bodyKey)}</p>
              </FadeRise>
            ))}
          </ul>
        </section>

        {/* 02 — Manifesto: obsidian gallery band */}
        <Section index="02" label={t("teacherApproachTitle")} tone="obsidian">
          <span aria-hidden="true" className="block h-px w-12 bg-brand" />
          <RevealText as="h2" className="display mt-8 max-w-4xl text-4xl md:text-6xl">
            {t("teacherApproachDescription")}
          </RevealText>
        </Section>

        {/* 03 — Classroom, wide 16:9 plate */}
        <Section index="03" label={t("teacherClassesTitle")} className="border-t-0">
          <div className="grid gap-10 lg:grid-cols-9 lg:gap-6">
            <FadeRise className="lg:col-span-3">
              <p className="text-[15px] leading-relaxed text-stone">{t("teacherClassesDescription")}</p>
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

        {/* 04 — Featured courses (public showcase only) */}
        {!embedded && (
          <section
            id="courses-preview"
            className="rhythm-y grid scroll-mt-14 gap-10 border-t border-hairline md:grid-cols-12 md:gap-6"
          >
            <div className="md:col-span-3">
              <Meta className="text-ink">04 / {t("featuredCourses")}</Meta>
              <p className="mt-2 text-sm text-stone">{t("featuredCoursesNote")}</p>
            </div>
            <ul className="grid gap-6 md:col-span-9 md:grid-cols-2">
              {studentCourses.map((course, index) => (
                <FadeRise as="li" key={course.id} delay={index * 100} className="surface-card flex flex-col">
                  <div className="flex-1 p-5 sm:p-6">
                    <Tag tone="info">{subjectLabel(t, course.subject)}</Tag>
                    <h3 className="mt-5 text-xl font-medium tracking-tight text-ink">{course.title}</h3>
                    <Meta className="mt-2 tabular-nums">
                      {t("lessonsCount", { count: course.lessonCount })} · {course.totalDuration}
                    </Meta>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-5 py-4 sm:px-6">
                    <span className="text-base font-medium text-ink tabular-nums">{formatLkr(course.priceLkr)}</span>
                    <Link to={signedIn ? "/student/courses" : "/student/login"} className="btn btn-ghost">
                      {signedIn ? t("viewCourse") : t("signInToView")}
                      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </FadeRise>
              ))}
            </ul>
          </section>
        )}
      </Main>

      {!embedded && (
        <footer className="border-t border-hairline bg-surface">
          <div className={`flex flex-wrap items-center justify-between gap-x-6 py-2 ${FRAME}`}>
            <Meta>
              LessonFlow © {YEAR} · {t("highlightGradesTitle")}
            </Meta>
            <Link
              to="/login"
              className="meta inline-flex min-h-11 items-center text-ink transition-colors duration-150 hover:text-brand"
            >
              {t("teacherWorkspace")} →
            </Link>
          </div>
        </footer>
      )}
    </div>
  );
}
