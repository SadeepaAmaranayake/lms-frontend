import { ArrowUpRight } from "lucide-react";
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
import { studentIndex } from "../data/studentNav";
import { subjectLabel } from "../lib/catalog";

/* Quick links keep Papers, Profile and About Teacher one tap away on phones. */
const QUICK_LINKS = [
  { to: "/student/courses", labelKey: "courses" },
  { to: "/student/tutes", labelKey: "tutes" },
  { to: "/student/papers", labelKey: "papers" },
  { to: "/student/payments", labelKey: "payments" },
  { to: "/student/profile", labelKey: "profile" },
  { to: "/student/teacher", labelKey: "aboutTeacher" },
];

function Kpi({ label, children, note }) {
  return (
    <div className="bg-surface p-5 sm:p-6">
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
            className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border border-danger-border border-l-2 border-l-danger bg-danger-soft py-1 pr-1 pl-4 text-sm text-danger"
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

        {/* 1px hairline bento: gap-px over a hairline ground draws the internal rules. */}
        <section
          aria-label={t("dashboard")}
          className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3"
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
            <p className="text-4xl leading-none font-medium tracking-tight text-ink tabular-nums">
              {String(student.purchasedCourseIds.length).padStart(2, "0")}
            </p>
          </Kpi>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <h2 className="meta mb-3 text-ink">{t("upcomingClass")}</h2>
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
            <h2 className="meta mb-3 text-ink">{t("quickAccess")}</h2>
            <ul className="surface-card">
              {QUICK_LINKS.map((item) => (
                <li key={item.to} className="border-b border-hairline last:border-b-0">
                  <Link
                    to={item.to}
                    className="group flex min-h-12 items-center gap-4 px-5 text-sm text-ink transition-colors duration-150 hover:bg-surface-subtle"
                  >
                    <span className="w-5 font-mono text-[11px] text-stone tabular-nums">{studentIndex(item.to)}</span>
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
