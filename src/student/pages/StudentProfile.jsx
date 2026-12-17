import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import { FadeRise, Meta, Section } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import PaymentStatus from "../components/PaymentStatus";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById } from "../data/studentMockData";

export default function StudentProfile() {
  const [pageState, setPageState] = useState("success");
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const fields = [
    [t("fullName"), student.fullName],
    [t("phoneNumber"), student.phone],
    [t("gradeLabel"), t("grade", { grade: student.grade })],
    [t("school"), student.school],
    [t("registrationDate"), student.registrationDate],
    [t("accountStatus"), t(student.status.toLowerCase())],
  ];

  return (
    <div>
      <StudentPageHeader eyebrow={t("studentPortal")} title={t("profile")} description={t("profileDescription")} />

      <DevStateControls value={pageState} onChange={setPageState} />

      <PageState state={pageState} onRetry={() => setPageState("success")}>
        <Section index="01" label={student.fullName}>
          <dl className="border-t border-foreground">
            {fields.map(([label, value], index) => (
              <FadeRise
                key={label}
                delay={index * 50}
                className="grid gap-2 border-b border-border py-5 sm:grid-cols-3 sm:items-baseline sm:gap-6"
              >
                <Meta as="dt">{label}</Meta>
                <dd className="text-xl font-medium tracking-tight capitalize sm:col-span-2">{value}</dd>
              </FadeRise>
            ))}
            <FadeRise
              delay={fields.length * 50}
              className="grid gap-2 border-b border-border py-5 sm:grid-cols-3 sm:items-baseline sm:gap-6"
            >
              <Meta as="dt">{t("paymentStatus")}</Meta>
              <dd className="sm:col-span-2">
                <PaymentStatus status={student.paymentStatus} />
              </dd>
            </FadeRise>
          </dl>
        </Section>
      </PageState>
    </div>
  );
}
