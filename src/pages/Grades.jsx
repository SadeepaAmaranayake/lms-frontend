import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import PageHeader from "../components/PageHeader";
import { grades } from "../data/mockData";
import { pad } from "@/lib/format";

export default function Grades() {
  return (
    <div>
      <PageHeader
        eyebrow="Class groups"
        title="Grades 6–13"
        description="Open a grade to review its students, schedule and content."
      />

      <ul className="mt-6 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {grades.map((grade) => (
          <li key={grade.id} className="bg-surface">
            <Link
              to={`/grades/${grade.id}`}
              className="group block p-5 transition-colors duration-150 hover:bg-surface-subtle"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.06em] text-brand tabular-nums">
                  {pad(grade.id)}
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-stone transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                />
              </div>
              <h2 className="mt-6 text-xl font-medium tracking-tight text-ink">Grade {grade.id}</h2>
              <div className="meta mt-5 flex justify-between gap-3 border-t border-hairline pt-3 tabular-nums">
                <span>{grade.students} students</span>
                <span>{grade.nextClass}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
