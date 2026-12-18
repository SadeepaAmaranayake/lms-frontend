import { ArrowRight, Clock, MessageCircle, Phone, ShieldCheck, Video, Wallet } from "lucide-react";
import { Link, useNavigate } from "react-router";

import teacherProfile from "../../assets/teacher-profile.jpg";
import teacherClassroom from "../../assets/teacher-classroom.jpg";
import { FadeRise, Media, RevealText, Tag } from "../../components/editorial";
import { YEAR } from "@/lib/format";
import useLanguage from "../../i18n/useLanguage";
import PublicTopBar from "../components/PublicTopBar";
import { studentCourses } from "../data/studentMockData";
import { formatLkr, subjectLabel } from "../lib/catalog";

const HIGHLIGHTS = [
  { icon: Video, titleKey: "highlightGradesTitle", bodyKey: "highlightGradesBody" },
  { icon: ShieldCheck, titleKey: "highlightLibraryTitle", bodyKey: "highlightLibraryBody" },
  { icon: Wallet, titleKey: "highlightPaymentsTitle", bodyKey: "highlightPaymentsBody" },
];

const CONTAINER = "mx-auto max-w-6xl px-5 sm:px-8";

function SectionHeading({ title, body }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {body && <p className="mt-3 text-base leading-relaxed text-stone">{body}</p>}
    </div>
  );
}

/**
 * Public landing page (/student) and the embedded About Teacher page
 * (/student/teacher). Embedded keeps hero, highlights and teacher profile
 * inside the workspace frame, without the navbar, courses, contact or footer.
 */
export default function StudentHome({ embedded = false }) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const signedIn = sessionStorage.getItem("student-authenticated") === "true";
  const frame = embedded ? "" : CONTAINER;

  const hero = (
    <section className={embedded ? "" : "bg-surface py-16 md:py-20"}>
      <div className={`grid items-center gap-12 lg:grid-cols-2 ${frame}`}>
        <div>
          <Tag tone="info">{t("heroBadge")}</Tag>
          <RevealText as="h1" className="display mt-5 text-[clamp(2.5rem,5vw,3.75rem)]">
            {t("meetTeacher")}
          </RevealText>
          <FadeRise delay={200}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone">{t("teacherDescription")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn"
                onClick={() => navigate(embedded ? "/student/dashboard" : "/student/login")}
              >
                {embedded ? t("openDashboard") : t("continueToLogin")}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
              {embedded ? (
                <Link to="/student/courses" className="btn btn-ghost">
                  {t("viewCourses")}
                </Link>
              ) : (
                <a href="#courses" className="btn btn-ghost">
                  {t("viewCourses")}
                </a>
              )}
            </div>
          </FadeRise>
        </div>

        <Media
          src={teacherProfile}
          alt={t("teacherName")}
          ratio="aspect-[4/5]"
          delay={150}
          className="mx-auto max-w-md rounded-2xl shadow-[var(--shadow-card)] lg:mr-0"
        />
      </div>

      <ul id="classes" className={`mt-14 grid scroll-mt-24 gap-4 sm:grid-cols-3 ${embedded ? "" : CONTAINER}`}>
        {HIGHLIGHTS.map(({ icon: Icon, titleKey, bodyKey }, index) => (
          <FadeRise as="li" key={titleKey} delay={index * 80} className="surface-card p-6">
            <span className="grid size-10 place-items-center rounded-lg bg-brand-soft text-brand">
              <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-ink">{t(titleKey)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone">{t(bodyKey)}</p>
          </FadeRise>
        ))}
      </ul>
    </section>
  );

  const about = (
    <section id="about" className={embedded ? "mt-16" : "scroll-mt-20 bg-surface py-16 md:py-20"}>
      <div className={`grid items-center gap-12 lg:grid-cols-2 ${frame}`}>
        <Media
          src={teacherClassroom}
          alt={t("teacherClassesTitle")}
          ratio="aspect-[4/3]"
          className="rounded-2xl shadow-[var(--shadow-card)]"
        />
        <FadeRise>
          <p className="text-sm font-semibold text-brand">{t("meetTeacher")}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">{t("teacherName")}</h2>
          <p className="mt-1 text-sm text-stone">{t("teacherSubject")}</p>
          <div className="mt-8 space-y-6">
            <div>
              <h3 className="text-base font-semibold text-ink">{t("teacherApproachTitle")}</h3>
              <p className="mt-1.5 leading-8 text-stone">{t("teacherApproachDescription")}</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-ink">{t("teacherClassesTitle")}</h3>
              <p className="mt-1.5 leading-8 text-stone">{t("teacherClassesDescription")}</p>
            </div>
          </div>
        </FadeRise>
      </div>
    </section>
  );

  if (embedded) {
    return (
      <div className="pb-8">
        {hero}
        {about}
      </div>
    );
  }

  const contacts = [
    { icon: MessageCircle, label: t("whatsapp"), value: "077 000 0000", href: "https://wa.me/94770000000" },
    { icon: Phone, label: t("phoneLabel"), value: "077 000 0000", href: "tel:+94770000000" },
    { icon: Clock, label: t("classHours"), value: t("classHoursValue") },
  ];

  return (
    <div className="stage min-h-screen overflow-x-clip bg-surface">
      <PublicTopBar
        links={[
          { href: "#classes", label: t("classes") },
          { href: "#courses", label: t("courses") },
          { href: "#about", label: t("navAbout") },
          { href: "#contact", label: t("navContact") },
        ]}
        action={
          <Link to="/student/login" className="btn px-4">
            {t("signIn")}
          </Link>
        }
      />

      <main>
        {hero}

        <section id="courses" className="scroll-mt-20 bg-paper py-16 md:py-20">
          <div className={CONTAINER}>
            <SectionHeading title={t("featuredCourses")} body={t("featuredCoursesNote")} />
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {studentCourses.map((course, index) => (
                <FadeRise
                  as="li"
                  key={course.id}
                  delay={index * 100}
                  className="surface-card flex flex-col transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="flex-1 p-6">
                    <Tag tone="info">{subjectLabel(t, course.subject)}</Tag>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{course.title}</h3>
                    <p className="mt-2 text-sm text-stone tabular-nums">
                      {t("lessonsCount", { count: course.lessonCount })} · {course.totalDuration}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-6 py-4">
                    <span className="text-lg font-semibold text-ink tabular-nums">{formatLkr(course.priceLkr)}</span>
                    <Link to={signedIn ? "/student/courses" : "/student/login"} className="btn btn-ghost">
                      {signedIn ? t("viewCourse") : t("signInToView")}
                      <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </FadeRise>
              ))}
            </ul>
          </div>
        </section>

        {about}

        <section id="contact" className="scroll-mt-20 bg-paper py-16 md:py-20">
          <div className={CONTAINER}>
            <SectionHeading title={t("contactTitle")} body={t("contactBody")} />
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {contacts.map(({ icon: Icon, label, value, href }) => {
                const body = (
                  <>
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-stone">{label}</span>
                      <span className="mt-0.5 block text-base font-semibold text-ink tabular-nums">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="surface-card flex h-full items-center gap-4 p-5 transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)]"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="surface-card flex h-full items-center gap-4 p-5">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      {/* Dark slate footer (#1E293B): the only obsidian ground on this page. */}
      <footer className="obsidian">
        {/* .obsidian paints its own --paper ground; the inner wrapper switches to the #1E293B surface. */}
        <div className="bg-surface">
          <div className={`grid gap-8 py-12 sm:grid-cols-2 ${CONTAINER}`}>
            <div>
              <p className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-ink">
                <span aria-hidden="true" className="size-3 rounded-[4px] bg-white" />
                LessonFlow
              </p>
              <p className="mt-3 max-w-sm text-sm text-stone">{t("footerTagline")}</p>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap content-start gap-x-2 sm:justify-end">
              {[
                ["#classes", t("classes")],
                ["#courses", t("courses")],
                ["#contact", t("navContact")],
              ].map(([href, label]) => (
                <a key={href} href={href} className="inline-flex min-h-11 items-center px-2 text-sm text-stone hover:text-ink">
                  {label}
                </a>
              ))}
              <Link to="/login" className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-ink hover:underline">
                {t("teacherWorkspace")} →
              </Link>
            </nav>
          </div>
          <div className="border-t border-hairline">
            <p className={`py-5 text-xs text-stone ${CONTAINER}`}>
              © {YEAR} LessonFlow · {t("highlightGradesTitle")} · {t("allRightsReserved")}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
