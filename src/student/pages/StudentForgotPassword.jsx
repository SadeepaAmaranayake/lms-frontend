import { Phone } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { IconInput } from "../../components/AuthFields";
import useLanguage from "../../i18n/useLanguage";
import StudentAuthLayout from "../components/StudentAuthLayout";
import { normalizePhone } from "../data/studentMockData";

export default function StudentForgotPassword() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleaned = normalizePhone(phone);
    if (!/^07\d{8}$/.test(cleaned)) {
      setError(t("invalidPhone"));
      return;
    }
    // Same response for every valid number, so this page never reveals
    // which numbers have accounts.
    navigate("/student/otp", { state: { mode: "reset", phone: cleaned } });
  }

  return (
    <StudentAuthLayout backTo="/student/login" backLabelKey="backToSignIn">
      <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">{t("forgotTitle")}</h1>
      <p className="mt-2 text-sm text-stone">{t("forgotSubtitle")}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <IconInput
          id="forgot-phone"
          label={t("mobileNumber")}
          icon={Phone}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0771234567"
          required
          value={phone}
          onChange={(event) => {
            setPhone(event.target.value);
            setError("");
          }}
          error={error}
        />
        <button type="submit" className="btn w-full">
          {t("sendCode")}
        </button>
      </form>
    </StudentAuthLayout>
  );
}
