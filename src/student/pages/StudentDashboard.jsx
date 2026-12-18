import { ArrowUpRight, ClipboardList, FileText, GraduationCap, SquarePlay, UserRound, Wallet } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import { Meta } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import ClassCard from "../components/ClassCard";
import PaymentStatus from "../components/PaymentStatus";
import StudentPageHeader from "../components/StudentPageHeader";
import ZoomJoinModal from "../components/ZoomJoinModal";
import { getStudentById, studentClasses, studentCourses } from "../data/studentMockData";
import { subjectLabel } from "../lib/catalog";

/* Quick links keep Papers, Profile and About Teacher one tap away on phones. */
const QUICK_LINKS = [
  { to: "/student/courses", labelKey: "courses", icon: SquarePlay },
  { to: "/student/tutes", labelKey: "tutes", icon: FileText },
  { to: "/student/papers", labelKey: "papers", icon: ClipboardList },
  { to: "/student/payments", labelKey: "payments", icon: Wallet },
  { to: "/student/profile", labelKey: "profile", icon: UserRound },
  { to: "/student/teacher", labelKey: "aboutTeacher", icon: GraduationCap },
];

function Kpi({ label, children, note }) {
  return (
    <div className="surface-card p-5 sm:p-6">
      <Meta>{label}</Meta>
      <div className="mt-4">{children}</div>
      {note && <p className="mt-2 text-sm text-stone">{note}</p>}
    </div>
  );
}

export default function StudentDashboard() {
  const [pageState, setPageState] = useState("success");
  const [joining, setJoining] = useState(null);
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const nextClass = studentClasses.find((classItem) => classItem.grade === student.grade);
  const latestPayment = student.payments[0];

  return (
    <div>
      <StudentPageHeader
        eyebrow={t("studentPortal")}
        title={t("welcome", { name: student.fullName })}
        description={t("studentDetails", { grade: student.grade, school: student.school })}
      />

      <div className="mt-6">
        <DevStateControls value={pageState} onChange={setPageState} />
      </div>

      <PageState state={pageState} onRetry={() => setPageState("success")}>
        {student.paymentStatus !== "paid" && (
          <div
            role="status"
            className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-danger-border bg-danger-soft py-1 pr-1 pl-4 text-sm text-danger"
          >
            <p className="py-2">{t("unpaidWarning")}</p>
            <Link
              to="/student/payments?action=submit-slip"
              className="inline-flex min-h-11 items-center px-3 font-medium whitespace-nowrap hover:underline"
            >
              {t("submitSlipShort")} →
            </Link>
          </div>
        )}

        {/* Floating KPI cards on the mist canvas. */}
        <section
          aria-label={t("dashboard")}
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          <Kpi
            label={t("nextClass")}
            note={
              nextClass ? t("classDateTime", { date: nextClass.date, time: nextClass.time }) : t("checkLater")
            }
          >
            <p className="text-2xl leading-tight font-medium tracking-tight text-ink">
              {nextClass ? subjectLabel(t, nextClass.subject) : t("noUpcomingClass")}
            </p>
          </Kpi>
          <Kpi
            label={t("paymentStatus")}
            note={
              latestPayment
                ? t("latestPayment", { period: `${t(latestPayment.month.toLowerCase())} ${latestPayment.year}` })
                : null
            }
          >
            <PaymentStatus status={student.paymentStatus} />
          </Kpi>
          <Kpi label={t("purchasedCourses")} note={t("ofCourses", { total: studentCourses.length })}>
            <p className="text-3xl leading-none font-semibold tracking-tight text-ink tabular-nums">
              {String(student.purchasedCourseIds.length).padStart(2, "0")}
            </p>
          </Kpi>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <h2 className="mb-3 text-base font-semibold text-ink">{t("upcomingClass")}</h2>
            {nextClass ? (
              <ClassCard classItem={nextClass} onJoin={setJoining} />
            ) : (
              <div className="surface-card p-5">
                <p className="text-base font-medium text-ink">{t("noUpcomingClass")}</p>
                <p className="mt-1 text-sm text-stone">{t("checkLater")}</p>
              </div>
            )}
          </section>

          <section className="lg:col-span-5">
            <h2 className="mb-3 text-base font-semibold text-ink">{t("quickAccess")}</h2>
            <ul className="surface-card">
              {QUICK_LINKS.map((item) => (
                <li key={item.to} className="border-b border-hairline last:border-b-0">
                  <Link
                    to={item.to}
                    className="group flex min-h-12 items-center gap-4 px-5 text-sm text-ink transition-colors duration-150 hover:bg-surface-subtle"
                  >
                    <item.icon size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-stone group-hover:text-brand" />
                    <span className="flex-1 font-medium">{t(item.labelKey)}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-stone transition-colors duration-150 group-hover:text-brand"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </PageState>

      <ZoomJoinModal classItem={joining} student={student} onClose={() => setJoining(null)} />
    </div>
  );
}
