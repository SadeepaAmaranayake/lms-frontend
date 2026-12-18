import { ArrowUpRight } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import ResourcePage from "./ResourcePage";
import { grades, students, timetable, tutes } from "../data/mockData";
import {
  gradeOptions,
  paymentOptions,
  validateDuplicateStudentPhone,
  validateGrade,
  validateSriLankanPhone,
} from "../data/formOptions";

const columns = [
  { key: "name", label: "Student" },
  { key: "phone", label: "Phone" },
  { key: "grade", label: "Grade", grade: true },
  { key: "status", label: "September payment", badge: true },
];

const fields = [
  { key: "name", label: "Full name", required: true, fullWidth: true },
  { key: "phone", label: "Student phone", required: true,
    placeholder: "0771234567",
    validate: (value, values, context) =>
      validateSriLankanPhone(value)
      || validateDuplicateStudentPhone(value, values, context) },
  { key: "parentPhone", label: "Parent phone", placeholder: "+94771234567",
    validate: validateSriLankanPhone },
  { key: "grade", label: "Grade", type: "select", required: true,
    options: gradeOptions, validate: validateGrade },
  { key: "school", label: "School" },
  { key: "status", label: "Payment status", type: "select", required: true,
    defaultValue: "Pending", options: paymentOptions },
];

const totalEnrolled = grades.reduce((sum, grade) => sum + grade.students, 0);

/** "All" plus one cell per grade; the selection lives in the URL (?grade=10). */
function GradePicker({ selected }) {
  const cells = [
    { id: null, label: "All", count: totalEnrolled },
    ...grades.map((grade) => ({ id: grade.id, label: String(grade.id), count: grade.students })),
  ];

  return (
    <nav aria-label="Choose a grade" className="mt-5">
      <ul className="grid grid-cols-5 gap-2 sm:grid-cols-9">
        {cells.map((cell) => {
          const active = cell.id === selected;
          return (
            <li key={cell.label} className="grid">
              <Link
                to={cell.id ? `/students?grade=${cell.id}` : "/students"}
                aria-current={active ? "page" : undefined}
                aria-label={cell.id ? `Grade ${cell.id}, ${cell.count} students` : `All grades, ${cell.count} students`}
                className={`flex min-h-14 flex-col justify-center rounded-xl border px-3 py-2 transition-colors duration-150 ${
                  active
                    ? "border-brand bg-brand-soft text-brand ring-1 ring-brand"
                    : "border-hairline bg-surface text-ink shadow-[var(--shadow-card)] hover:border-hairline-strong"
                }`}
              >
                <span className="text-lg leading-none font-semibold tracking-tight tabular-nums">{cell.label}</span>
                <span className={`mt-1 text-xs tabular-nums ${active ? "text-brand" : "text-stone"}`}>
                  {cell.count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** One-line class summary for the selected grade: schedule and materials. */
function GradeSummary({ grade }) {
  const classes = timetable.filter((entry) => entry.grade === grade.id);
  const materials = tutes.filter((tute) => tute.grade === grade.id);
  const facts = [
    ["Enrolled", `${grade.students} students`],
    ["Next class", grade.nextClass],
    [
      "Timetable",
      classes.length ? classes.map((entry) => `${entry.day} ${entry.time} · ${entry.topic}`).join(", ") : "Not scheduled",
    ],
  ];

  return (
    <section
      aria-label={`Grade ${grade.id} summary`}
      className="surface-card mt-3 flex flex-wrap items-center gap-x-8 gap-y-2 py-2 pr-2 pl-5"
    >
      {facts.map(([label, value]) => (
        <p key={label} className="flex items-baseline gap-2 text-sm text-ink">
          <span className="meta">{label}</span>
          <span className="tabular-nums">{value}</span>
        </p>
      ))}
      <Link
        to="/tutes"
        className="ml-auto inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-brand transition-colors duration-150 hover:bg-brand-soft"
      >
        {materials.length} {materials.length === 1 ? "tute" : "tutes"}
        <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
      </Link>
    </section>
  );
}

export default function Students() {
  const [searchParams] = useSearchParams();
  const grade = grades.find((item) => String(item.id) === searchParams.get("grade")) ?? null;

  return (
    <ResourcePage
      eyebrow="Grades 6–13"
      title={grade ? `Grade ${grade.id} students` : "Students"}
      description={
        grade
          ? "Students in this class group. Add a student here and their grade is filled in for you."
          : "Pick a grade to see that class, or search every student."
      }
      action="Add student"
      columns={grade ? columns.filter((column) => column.key !== "grade") : columns}
      rows={students}
      fields={fields}
      searchKeys={["name", "phone"]}
      searchPlaceholder={grade ? `Search Grade ${grade.id} by name or phone...` : "Search by name or phone..."}
      scope={grade ? { key: "grade", value: String(grade.id) } : null}
      createDefaults={grade ? { grade: String(grade.id) } : {}}
      pageSize={5}
    >
      <GradePicker selected={grade?.id ?? null} />
      {grade && <GradeSummary grade={grade} />}
    </ResourcePage>
  );
}
