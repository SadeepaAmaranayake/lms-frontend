import { useState } from "react";
import ErrorMessage from "./ErrorMessage";
import FormField from "./FormField";
import LoadingSpinner from "./LoadingSpinner";
import SelectField from "./SelectField";

export default function ResourceForm({ 
  fields, 
  initialValues, 
  onSubmit,
  onCancel,
  submitLabel,
  records = [],
  editingId = null
 }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateValue(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function validate() {
    const nextErrors = {};
    fields.forEach((field) => {
      const value = values[field.key];
      if (field.required && String(value ?? "").trim() === "") {
        nextErrors[field.key] = `${field.label} is required.`;
        return;
      }
      if (field.validate && value) {
        const message = field.validate(value, values, { records, editingId });
        if (message) nextErrors[field.key] = message;
      }
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    setSubmitError("");
    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to save.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <ErrorMessage>{submitError}</ErrorMessage>
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        {fields.map((field) => {
          const isFile = field.type === "file";
          const sharedProps = {
            label: field.label,
            required: field.required,
            error: errors[field.key],
            className: field.fullWidth ? "sm:col-span-2" : "",
            onChange: (event) => {
              const value = isFile
                ? event.target.files?.[0] ?? null
                : event.target.value;

              updateValue(field.key, value);
            },
            ...(isFile
              ? {}
              : {
                  value: values[field.key] ?? "",
                }),
          };
          if (field.type === "select") {
            return <SelectField key={field.key} {...sharedProps} options={field.options} />;
          }

          return (
            <FormField key={field.key} {...sharedProps}
              type={field.type ?? "text"}
              placeholder={field.placeholder}
              multiline={field.multiline}
              min={field.min}
              step={field.step}
              accept={field.accept}
            />
          );
        })}
      </div>
      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} disabled={submitting} className="btn btn-ghost">
          Cancel
        </button>
        <button type="submit" disabled={submitting} className="btn">
          {submitting ? <LoadingSpinner label="Saving" /> : submitLabel}
        </button>
      </div>
    </form>
  );
}
