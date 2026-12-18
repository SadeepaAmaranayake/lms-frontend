import { Link } from "react-router";
import StatusBadge from "../components/StatusBadge";
import WorkspaceHeader from "../components/WorkspaceHeader";
import { Meta } from "../components/editorial";
import { announcements, grades, payments, students, timetable } from "../data/mockData";

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Next timetable entry from today's weekday onwards, wrapping to next week. */
function findNextClass(today = new Date()) {
  if (timetable.length === 0) return null;
  const todayIndex = today.getDay();
  const daysUntil = (entry) => (WEEKDAYS.indexOf(entry.day) - todayIndex + 7) % 7;
  return [...timetable].sort((a, b) => daysUntil(a) - daysUntil(b))[0] ?? timetable[0];
}

function Kpi({ label, value, note, dot }) {
  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex items-center gap-2">
        {dot && <span aria-hidden="true" className={`size-2 rounded-full ${dot}`} />}
        <Meta>{label}</Meta>
      </div>
      <p className="mt-3 text-3xl leading-none font-semibold tracking-tight text-ink tabular-nums">{value}</p>
      <p className="mt-2 text-sm text-stone tabular-nums">{note}</p>
    </div>
  );
}

function Panel({ title, linkTo, linkLabel, children, className = "" }) {
  return (
    <section className={`surface-card flex flex-col ${className}`}>
      <div className="flex items-center justify-between gap-4 border-b border-hairline py-2 pr-2 pl-5">
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        <Link
          to={linkTo}
          className="inline-flex min-h-10 shrink-0 items-center rounded-lg px-3 text-sm font-medium whitespace-nowrap text-brand transition-colors duration-150 hover:bg-brand-soft"
        >
          {linkLabel} →
        </Link>
      </div>
      {children}
    </section>
  );
}

export default function Dashboard() {
  const totalStudents = grades.reduce((sum, grade) => sum + grade.students, 0);
  const paidCount = payments.filter((payment) => payment.status === "Paid").length;
  const pendingCount = payments.filter((payment) => payment.status === "Pending").length;
  const unpaidCount = payments.filter((payment) => payment.status === "Unpaid").length;
  const publishedCount = announcements.filter((item) => item.status === "Published").length;
  const collected = payments.length ? Math.round((paidCount / payments.length) * 100) : 0;
  const attention = payments.filter((payment) => payment.status !== "Paid");

  const next = findNextClass();
  const nextGrade = next ? grades.find((grade) => grade.id === next.grade) : null;

  return (
    <div>
      <WorkspaceHeader
        eyebrow="Overview"
        title="Workspace overview"
        description="Live snapshot of enrollments, monthly collections, and upcoming sessions."
        action={
          <Link to="/payments" className="btn">
            Review payments
          </Link>
        }
      />

      {/* Floating KPI cards on the mist canvas. */}
      <section
        aria-label="Key figures"
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <Kpi label="Total students" value={totalStudents} note={`Across ${grades.length} grades`} />
        <Kpi
          label="Paid this month"
          value={`${paidCount}/${payments.length}`}
          note={`${collected}% collected`}
          dot="bg-success-dot"
        />
        <Kpi
          label="Needs attention"
          value={pendingCount + unpaidCount}
          note={`${pendingCount} pending · ${unpaidCount} unpaid`}
          dot="bg-warning-dot"
        />
        <Kpi
          label="Published notices"
          value={publishedCount}
          note={`${announcements.length} total notices`}
          dot="bg-brand"
        />
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Panel
          title="Payments requiring attention"
          linkTo="/payments"
          linkLabel="All payments"
          className="lg:col-span-7"
        >
          {attention.length === 0 ? (
            <p className="px-5 py-8 text-sm text-stone">Every payment this month is collected.</p>
          ) : (
            <ul>
              {attention.map((payment) => (
                <li
                  key={payment.id}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-hairline px-5 py-3 last:border-b-0 sm:grid-cols-[1fr_auto_auto]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{payment.student}</p>
                    <p className="text-xs text-stone tabular-nums">
                      Grade {payment.grade} · {payment.month}
                    </p>
                  </div>
                  <p className="text-right text-sm text-ink tabular-nums">{payment.amount}</p>
                  <div className="col-span-2 sm:col-span-1 sm:justify-self-end">
                    <StatusBadge value={payment.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Recent students" linkTo="/students" linkLabel="All students" className="lg:col-span-5">
          <ul>
            {students.slice(0, 5).map((student) => (
              <li
                key={student.id}
                className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3 last:border-b-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{student.name}</p>
                  <p className="text-xs text-stone tabular-nums">
                    Grade {student.grade} · {student.phone}
                  </p>
                </div>
                <StatusBadge value={student.status} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <section aria-labelledby="next-class-title" className="mt-6 rounded-xl border border-brand-border bg-brand-soft p-6 sm:p-8">
        {next ? (
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Meta>Next scheduled class</Meta>
              <h2 id="next-class-title" className="display-app mt-3 text-ink">
                Grade {next.grade}
              </h2>
              <p className="mt-1.5 text-sm text-stone">{next.topic}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link to="/timetable" className="btn">
                  Open timetable →
                </Link>
                <Link to="/zoom-links" className="btn btn-ghost">
                  Zoom links →
                </Link>
              </div>
            </div>
            <dl className="md:col-span-5">
              {[
                ["Day", next.day],
                ["Time", next.time],
                ["Enrolled", nextGrade ? `${nextGrade.students} students` : "—"],
              ].map(([term, value]) => (
                <div key={term} className="flex items-baseline justify-between gap-4 border-b border-brand-border py-2.5 last:border-b-0">
                  <dt className="meta">{term}</dt>
                  <dd className="text-sm font-medium text-ink tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : (
          <>
            <Meta>Next scheduled class</Meta>
            <h2 id="next-class-title" className="display-app mt-3 text-ink">
              No classes scheduled
            </h2>
            <Link to="/timetable" className="btn mt-6">
              Add a class →
            </Link>
          </>
        )}
      </section>
    </div>
  );
}
