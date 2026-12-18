import { Upload } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import PaymentStatus from "../components/PaymentStatus";
import SearchField from "../components/SearchField";
import SlipUploadDrawer from "../components/SlipUploadDrawer";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById } from "../data/studentMockData";
import { formatLkr } from "../lib/catalog";

const COLUMNS = ["period", "amount", "status", "date", "reference"];

export default function StudentPayments() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const [payments, setPayments] = useState(() => student.payments);
  // The dashboard's "Submit slip →" link deep-links straight into the drawer.
  const [slipOpen, setSlipOpen] = useState(() => searchParams.get("action") === "submit-slip");
  const [submitted, setSubmitted] = useState(null);

  const periodLabel = (payment) => `${t(payment.month.toLowerCase())} ${payment.year}`;
  const searchText = search.trim().toLowerCase();
  const filteredPayments = payments.filter((payment) =>
    `${payment.month} ${periodLabel(payment)} ${payment.reference}`.toLowerCase().includes(searchText),
  );
  const contentState = payments.length === 0 ? "empty" : filteredPayments.length === 0 ? "no-results" : "success";
  const visibleState = pageState === "success" ? contentState : pageState;

  function closeSlip() {
    setSlipOpen(false);
    if (searchParams.has("action")) setSearchParams({}, { replace: true });
  }

  function handleSubmitSlip(record) {
    setPayments((current) => [record, ...current]);
    setSearch("");
    setSubmitted(record);
  }

  return (
    <div>
      <StudentPageHeader
        eyebrow={t("studentPortal")}
        title={t("payments")}
        description={t("paymentsDescription")}
        action={
          <button type="button" onClick={() => setSlipOpen(true)} className="btn">
            <Upload size={16} strokeWidth={1.5} aria-hidden="true" />
            {t("submitSlip")}
          </button>
        }
      />

      <div className="mt-6">
        <DevStateControls value={pageState} onChange={setPageState} />
      </div>

      {submitted && (
        <div
          role="status"
          className="mb-4 flex flex-wrap items-center justify-between gap-x-4 rounded-lg border border-success-border bg-success-soft py-1 pr-1 pl-4 text-sm text-success"
        >
          <p className="py-2">{t("slipSubmitted", { period: periodLabel(submitted) })}</p>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="min-h-11 rounded-md px-3 text-sm font-medium text-success transition-colors duration-150 hover:bg-success/10"
          >
            {t("dismiss")}
          </button>
        </div>
      )}

      <SearchField
        id="payment-search"
        label={t("searchPayments")}
        value={search}
        onChange={setSearch}
        placeholder={t("searchPayments")}
      />

      <div className="mt-6">
        <PageState state={visibleState} onRetry={() => setPageState("success")}>
          <div className="surface-card overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead className="border-b border-hairline bg-paper">
                <tr>
                  {COLUMNS.map((key) => (
                    <th key={key} scope="col" className="px-5 py-3 text-xs font-semibold text-stone">
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="border-b border-hairline transition-colors duration-150 last:border-b-0 hover:bg-surface-subtle/60"
                  >
                    <td className="px-5 py-3.5 text-sm font-medium text-ink">{periodLabel(payment)}</td>
                    <td className="px-5 py-3.5 text-sm text-ink tabular-nums">{formatLkr(payment.amount)}</td>
                    <td className="px-5 py-3.5">
                      <PaymentStatus status={payment.status} />
                    </td>
                    <td className="px-5 py-3.5 text-sm text-stone tabular-nums">{payment.paymentDate}</td>
                    <td className="px-5 py-3.5 text-sm text-stone">
                      <span className="font-mono text-xs text-ink">{payment.reference}</span>
                      {payment.slipFileName && (
                        <span className="mt-0.5 block max-w-[14rem] truncate text-xs">{payment.slipFileName}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageState>
      </div>

      <SlipUploadDrawer open={slipOpen} onClose={closeSlip} onSubmitSlip={handleSubmitSlip} />
    </div>
  );
}
