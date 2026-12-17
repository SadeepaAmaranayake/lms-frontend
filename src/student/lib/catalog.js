/** Shared helpers for the student catalogue pages (subjects, chips, currency). */

/** Bilingual subject name with an English fallback for subjects without a key. */
export function subjectLabel(t, subject) {
  const key = `subject${String(subject).replace(/\s+/g, "")}`;
  const label = t(key);
  return label === key ? subject : label;
}

/** Chip list for SearchField: "All" plus every subject present in the records. */
export function subjectChips(records, t) {
  const subjects = [...new Set(records.map((record) => record.subject))];
  return [
    { value: "all", label: t("allSubjects") },
    ...subjects.map((subject) => ({ value: subject, label: subjectLabel(t, subject) })),
  ];
}

export function matchesSubject(record, subject) {
  return subject === "all" || record.subject === subject;
}

export function formatLkr(amount) {
  return `LKR ${Number(amount).toLocaleString("en-US")}`;
}
