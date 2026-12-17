import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import PaymentStatus from "../components/PaymentStatus";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById } from "../data/studentMockData";

export default function StudentPayments() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const filteredPayments = student.payments.filter((payment) =>
    `${payment.month} ${payment.year} ${payment.reference}`.toLowerCase().includes(search.toLowerCase()),
  );
  const contentState =
    student.payments.length === 0 ? "empty" : filteredPayments.length === 0 ? "no-results" : "success";
  const visibleState = pageState === "success" ? contentState : pageState;

  return (
    <div>
      <StudentPageHeader eyebrow={t("studentPortal")} title={t("payments")} description={t("paymentsDescription")} />

      <DevStateControls value={pageState} onChange={setPageState} />
      <SearchField id="payment-search" label={t("searchPayments")} value={search} onChange={setSearch} placeholder={t("searchPayments")} />

      <div className="mt-16">
        <PageState state={visibleState} onRetry={() => setPageState("success")}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-foreground">
                  {["period", "amount", "status", "date", "reference"].map((key) => (
                    <th key={key} className="meta py-3 pr-6 font-normal">
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment, index) => (
                  <tr
                    key={payment.id}
                    className="fade-rise border-b border-border"
                    style={{ "--reveal-delay": `${index * 50}ms` }}
                  >
                    <td className="py-5 pr-6 text-[15px] font-medium tracking-tight">
                      {t(payment.month.toLowerCase())} {payment.year}
                    </td>
                    <td className="py-5 pr-6 text-[15px] tabular-nums">LKR {payment.amount.toLocaleString()}</td>
                    <td className="py-5 pr-6">
                      <PaymentStatus status={payment.status} />
                    </td>
                    <td className="meta py-5 pr-6">{payment.paymentDate}</td>
                    <td className="meta py-5 pr-6">{payment.reference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageState>
      </div>
    </div>
  );
}
