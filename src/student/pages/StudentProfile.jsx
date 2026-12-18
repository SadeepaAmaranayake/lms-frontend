import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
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
    [t("paymentStatus"), <PaymentStatus key="payment" status={student.paymentStatus} />],
  ];

  return (
    <div>
      <StudentPageHeader eyebrow={t("studentPortal")} title={t("profile")} description={t("profileDescription")} />

      <div className="mt-6">
        <DevStateControls value={pageState} onChange={setPageState} />
      </div>

      <PageState state={pageState} onRetry={() => setPageState("success")}>
        <div className="grid gap-6 lg:grid-cols-12">
          <dl className="surface-card lg:col-span-8">
            {fields.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 border-b border-hairline px-5 py-3.5 last:border-b-0 sm:grid-cols-3 sm:items-center sm:gap-6"
              >
                <dt className="meta">{label}</dt>
                <dd className="text-sm font-medium text-ink tabular-nums sm:col-span-2">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="lg:col-span-4">
            <Link
              to="/student/teacher"
              className="surface-card group flex min-h-12 items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-hairline-strong"
            >
              {t("aboutTeacher")}
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-stone transition-colors duration-150 group-hover:text-brand"
              />
            </Link>
          </div>
        </div>
      </PageState>
    </div>
  );
}
