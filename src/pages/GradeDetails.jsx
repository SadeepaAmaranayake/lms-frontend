import { Link, useParams } from "react-router";
import StatusBadge from "../components/StatusBadge";
import WorkspaceHeader from "../components/WorkspaceHeader";
import { Meta } from "../components/editorial";
import { grades, students, timetable, tutes } from "../data/mockData";
import { pad } from "@/lib/format";

function Stat({ label, value, note }) {
  return (
    <div className="bg-surface p-5 sm:p-6">
      <Meta>{label}</Meta>
      <p className="mt-4 text-4xl leading-none font-medium tracking-tight text-ink tabular-nums">{value}</p>
      <p className="mt-2 text-sm text-stone">{note}</p>
    </div>
  );
}

function Panel({ title, children, className = "" }) {
  return (
    <section className={`surface-card ${className}`}>
      <h2 className="meta border-b border-hairline px-5 py-3.5 text-ink">{title}</h2>
      {children}
    </section>
  );
}

function Empty({ children }) {
  return <p className="px-5 py-6 text-sm text-stone">{children}</p>;
}

export default function GradeDetails() {
  const { gradeNumber } = useParams();
  const number = Number(gradeNumber);
  const grade = grades.find((item) => item.id === number);

  if (!grade) {
    return (
      <div className="surface-card p-6">
        <p className="text-danger">That grade does not exist.</p>
        <Link to="/grades" className="meta mt-4 inline-flex min-h-10 items-center text-brand">
          ← All grades
        </Link>
      </div>
    );
  }

  const gradeStudents = students.filter((item) => item.grade === number);
  const classes = timetable.filter((item) => item.grade === number);
  const materials = tutes.filter((item) => item.grade === number);

  return (
    <div>
      <Link
        to="/grades"
        className="meta -ml-3 mb-3 inline-flex min-h-10 items-center px-3 text-ink transition-colors duration-150 hover:bg-surface-subtle"
      >
        ← All grades
      </Link>

      <WorkspaceHeader
        index={`02.${pad(grade.id)}`}
        eyebrow="Class group"
        title={grade.name}
        description={`Next class ${grade.nextClass}. Overview of students, schedule and materials.`}
      />

      <section
        aria-label="Grade figures"
        className="mt-6 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-3"
      >
        <Stat label="Total students" value={grade.students} note={`${gradeStudents.length} sample records shown`} />
        <Stat label="Scheduled classes" value={classes.length} note={grade.nextClass} />
        <Stat label="Tutes" value={materials.length} note="Published and draft" />
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Panel title="Enrolled sample students" className="lg:col-span-6">
          {gradeStudents.length === 0 ? (
            <Empty>No sample students were added for this grade.</Empty>
          ) : (
            <ul>
              {gradeStudents.map((student) => (
                <li
                  key={student.id}
                  className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3 last:border-b-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{student.name}</p>
                    <p className="text-xs text-stone tabular-nums">{student.phone}</p>
                  </div>
                  <StatusBadge value={student.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Schedule & materials" className="lg:col-span-6">
          <Meta className="px-5 pt-4">Timetable</Meta>
          {classes.length === 0 ? (
            <Empty>No classes scheduled for this grade.</Empty>
          ) : (
            <ul className="mt-2">
              {classes.map((entry) => (
                <li key={entry.id} className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{entry.topic}</p>
                    <p className="text-xs text-stone tabular-nums">
                      {entry.day} · {entry.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <Meta className="px-5 pt-4">Tutes</Meta>
          {materials.length === 0 ? (
            <Empty>No tutes uploaded for this grade.</Empty>
          ) : (
            <ul className="mt-2">
              {materials.map((tute) => (
                <li
                  key={tute.id}
                  className="flex items-center justify-between gap-4 border-t border-hairline px-5 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{tute.title}</p>
                    <p className="text-xs text-stone tabular-nums">Uploaded {tute.uploaded}</p>
                  </div>
                  <StatusBadge value={tute.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
