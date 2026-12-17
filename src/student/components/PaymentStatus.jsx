import { Tag } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";

export default function PaymentStatus({ status }) {
  const { t } = useLanguage();
  return <Tag tone={status === "paid" ? "ink" : "alert"}>{t(status.toLowerCase())}</Tag>;
}
