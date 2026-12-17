import { useState } from "react";
import Drawer from "../../components/Drawer";
import FormField from "../../components/FormField";
import SelectField from "../../components/SelectField";
import useLanguage from "../../i18n/useLanguage";

const MONTHS = ["August", "September", "October", "November", "December"];
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".pdf"];
const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];
const MAX_BYTES = 5 * 1024 * 1024;

function emptyValues() {
  const currentMonth = new Date().toLocaleString("en-US", { month: "long" });
  return {
    month: MONTHS.includes(currentMonth) ? currentMonth : "",
    year: String(new Date().getFullYear()),
    amount: "2500",
    reference: "",
  };
}

/** Returns a translation key for the first problem with the file, or "". */
function validateSlipFile(file) {
  if (!file) return "slipFileRequired";
  const name = file.name.toLowerCase();
  if (!ALLOWED_EXTENSIONS.some((extension) => name.endsWith(extension))) return "slipFileInvalid";
  // Some browsers leave type empty; when present it must agree with the extension list.
  if (file.type && !ALLOWED_TYPES.includes(file.type)) return "slipFileInvalid";
  if (file.size > MAX_BYTES) return "slipFileTooLarge";
  return "";
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function validate(values, file) {
  const errors = {};
  if (!MONTHS.includes(values.month)) errors.month = "monthRequired";
  const year = Number(values.year);
  if (!Number.isInteger(year) || year < 2020 || year > 2100) errors.year = "yearInvalid";
  if (!(Number(values.amount) >= 1)) errors.amount = "amountInvalid";
  if (!values.reference.trim()) errors.reference = "referenceRequired";
  const fileError = validateSlipFile(file);
  if (fileError) errors.slipFile = fileError;
  return errors;
}

/** Bank slip form. Only the file's name and size are read: no object URLs, no previews. */
export default function SlipUploadDrawer({ open, onClose, onSubmitSlip }) {
  const { t } = useLanguage();
  const [values, setValues] = useState(emptyValues);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [formKey, setFormKey] = useState(0);
  const [wasOpen, setWasOpen] = useState(open);

  // Fresh form on every open; the old values stay visible while the drawer slides out.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setValues(emptyValues());
      setFile(null);
      setErrors({});
      setFormKey((key) => key + 1);
    }
  }

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleFileChange(event) {
    const nextFile = event.target.files?.[0] ?? null;
    setFile(nextFile);
    setErrors((current) => ({ ...current, slipFile: nextFile ? validateSlipFile(nextFile) || undefined : undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values, file);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmitSlip({
      id: crypto.randomUUID(),
      month: values.month,
      year: Number(values.year),
      amount: Number(values.amount),
      status: "pending",
      paymentDate: new Date().toISOString().slice(0, 10),
      reference: values.reference.trim(),
      slipFileName: file.name,
    });
    onClose();
  }

  const error = (name) => (errors[name] ? t(errors[name]) : undefined);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      width="md"
      eyebrow={t("payments")}
      title={t("submitSlip")}
      description={t("slipDrawerDescription")}
      footer={
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" onClick={onClose} className="btn btn-ghost">
            {t("cancel")}
          </button>
          <button type="submit" form="slip-upload-form" className="btn">
            {t("submitSlip")}
          </button>
        </div>
      }
    >
      <form key={formKey} id="slip-upload-form" noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        <SelectField
          label={t("billingMonth")}
          name="month"
          required
          value={values.month}
          onChange={(event) => update("month", event.target.value)}
          placeholder={t("selectOption")}
          options={MONTHS.map((month) => ({ value: month, label: t(month.toLowerCase()) }))}
          error={error("month")}
        />
        <FormField
          label={t("year")}
          name="year"
          type="number"
          inputMode="numeric"
          required
          value={values.year}
          onChange={(event) => update("year", event.target.value)}
          error={error("year")}
        />
        <FormField
          label={t("amountLkr")}
          name="amount"
          type="number"
          inputMode="numeric"
          min="1"
          required
          value={values.amount}
          onChange={(event) => update("amount", event.target.value)}
          error={error("amount")}
        />
        <FormField
          label={t("bankReference")}
          name="reference"
          required
          autoComplete="off"
          placeholder="BOC-882419"
          value={values.reference}
          onChange={(event) => update("reference", event.target.value)}
          error={error("reference")}
        />
        <div className="sm:col-span-2">
          <FormField
            label={t("slipFile")}
            name="slipFile"
            type="file"
            required
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={handleFileChange}
            error={error("slipFile")}
          />
          <p className="mt-1.5 text-xs text-stone">
            {file && !errors.slipFile ? `${file.name} · ${formatBytes(file.size)}` : t("slipFileHint")}
          </p>
        </div>
      </form>
    </Drawer>
  );
}
