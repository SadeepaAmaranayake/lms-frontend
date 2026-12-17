import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import { FadeRise, Meta, Section } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import ClassCard from "../components/ClassCard";
import PaymentStatus from "../components/PaymentStatus";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById, studentClasses } from "../data/studentMockData";

export default function StudentDashboard() {
  const [pageState, setPageState] = useState("success");
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const nextClass = studentClasses.find((classItem) => classItem.grade === student.grade);

  function handleJoin() {
    window.alert(t("zoomAlert"));
  }

  return (
    <div>
      <StudentPageHeader
        eyebrow={t("studentPortal")}
        title={t("welcome", { name: student.fullName })}
        description={t("studentDetails", { grade: student.grade, school: student.school })}
      />

      <DevStateControls value={pageState} onChange={setPageState} />

      <PageState state={pageState} onRetry={() => setPageState("success")}>
        {student.paymentStatus !== "paid" && (
          <p role="alert" className="mb-16 border-l border-destructive pl-4 text-destructive">
            {t("unpaidWarning")}
          </p>
        )}

        <section className="grid gap-x-6 gap-y-14 pb-16 md:grid-cols-3 md:pb-24">
          <FadeRise className="border-t border-foreground pt-4">
            <Meta>{t("nextClass")}</Meta>
            <p className="display mt-6 text-4xl md:text-5xl">{nextClass?.subject ?? t("noUpcomingClass")}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              {nextClass ? t("classDateTime", { date: nextClass.date, time: nextClass.time }) : t("checkLater")}
            </p>
          </FadeRise>

          <FadeRise delay={80} className="border-t border-foreground pt-4">
            <Meta>{t("paymentStatus")}</Meta>
            <div className="mt-6">
              <PaymentStatus status={student.paymentStatus} />
            </div>
          </FadeRise>

          <FadeRise delay={160} className="border-t border-foreground pt-4">
            <Meta>{t("purchasedCourses")}</Meta>
            <p className="display mt-6 text-6xl tabular-nums md:text-7xl">
              {String(student.purchasedCourseIds.length).padStart(2, "0")}
            </p>
          </FadeRise>
        </section>

        <Section index="01" label={t("upcomingClass")}>
          {nextClass ? (
            <div className="max-w-2xl">
              <ClassCard classItem={nextClass} onJoin={handleJoin} />
            </div>
          ) : (
            <PageState state="empty" />
          )}
        </Section>
      </PageState>
    </div>
  );
}
