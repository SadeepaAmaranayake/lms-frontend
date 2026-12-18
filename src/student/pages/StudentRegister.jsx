import { Phone, UserRound } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { IconInput, PasswordInput } from "../../components/AuthFields";
import SelectField from "../../components/SelectField";
import useLanguage from "../../i18n/useLanguage";
import StudentAuthLayout from "../components/StudentAuthLayout";
import { findStudentByPhone, normalizePhone } from "../data/studentMockData";

const GRADES = [6, 7, 8, 9, 10, 11, 12, 13];

function validate(values) {
  const errors = {};
  const phone = normalizePhone(values.phone);
  if (!values.fullName.trim()) errors.fullName = "nameRequired";
  if (!/^07\d{8}$/.test(phone)) errors.phone = "invalidPhone";
  else if (findStudentByPhone(phone)) errors.phone = "phoneAlreadyRegistered";
  if (!GRADES.includes(Number(values.grade))) errors.grade = "selectGrade";
  if (values.password.length < 8) errors.password = "passwordTooShort";
  if (values.confirm !== values.password) errors.confirm = "passwordsDoNotMatch";
  return errors;
}

export default function StudentRegister() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [values, setValues] = useState({ fullName: "", phone: "", grade: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // The password never travels in router state; the backend sets it after OTP.
    navigate("/student/otp", {
      state: {
        mode: "register",
        phone: normalizePhone(values.phone),
        fullName: values.fullName.trim(),
        grade: Number(values.grade),
      },
    });
  }

  const error = (name) => (errors[name] ? t(errors[name]) : undefined);

  return (
    <StudentAuthLayout backTo="/student/login" backLabelKey="backToSignIn">
      <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">{t("registerTitle")}</h1>
      <p className="mt-2 text-sm text-stone">{t("registerSubtitle")}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <IconInput
          id="register-name"
          label={t("fullName")}
          icon={UserRound}
          autoComplete="name"
          required
          value={values.fullName}
          onChange={(event) => update("fullName", event.target.value)}
          error={error("fullName")}
        />
        <IconInput
          id="register-phone"
          label={t("mobileNumber")}
          icon={Phone}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0771234567"
          required
          value={values.phone}
          onChange={(event) => update("phone", event.target.value)}
          error={error("phone")}
        />
        <SelectField
          id="register-grade"
          label={t("gradeLabel")}
          required
          value={values.grade}
          onChange={(event) => update("grade", event.target.value)}
          placeholder={t("selectOption")}
          options={GRADES.map((grade) => ({ value: String(grade), label: t("grade", { grade }) }))}
          error={error("grade")}
        />
        <PasswordInput
          id="register-password"
          label={t("password")}
          autoComplete="new-password"
          required
          value={values.password}
          onChange={(event) => update("password", event.target.value)}
          showLabel={t("showPassword")}
          hint={t("passwordHint")}
          error={error("password")}
        />
        <PasswordInput
          id="register-confirm"
          label={t("confirmPassword")}
          autoComplete="new-password"
          required
          value={values.confirm}
          onChange={(event) => update("confirm", event.target.value)}
          showLabel={t("showPassword")}
          error={error("confirm")}
        />

        <button type="submit" className="btn w-full">
          {t("createAccountButton")}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone">
        {t("haveAccount")}{" "}
        <Link to="/student/login" className="inline-flex min-h-11 items-center font-medium text-brand hover:underline">
          {t("signIn")}
        </Link>
      </p>
    </StudentAuthLayout>
  );
}
