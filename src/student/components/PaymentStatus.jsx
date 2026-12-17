import { Tag } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";

const TONE_BY_STATUS = {
  paid: "success",
  pending: "warning",
  pending_review: "warning",
  unpaid: "danger",
  rejected: "danger",
};

export default function PaymentStatus({ status }) {
  const { t } = useLanguage();
  const key = String(status ?? "").toLowerCase();

  return <Tag tone={TONE_BY_STATUS[key] ?? "neutral"}>{t(key)}</Tag>;
}
