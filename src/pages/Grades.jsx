import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import PageHeader from "../components/PageHeader";
import { FadeRise, Meta } from "../components/editorial";
import { grades } from "../data/mockData";

export default function Grades() {
  return (
    <div>
      <PageHeader
        eyebrow="Class groups"
        title="Grades 6–13"
        description="Open a grade to review its students, schedule and content."
      />

      <ul className="border-t border-foreground">
        {grades.map((grade, index) => (
          <FadeRise as="li" key={grade.id} delay={index * 60}>
            <Link
              to={`/grades/${grade.id}`}
              className="group grid grid-cols-[4rem_1fr_auto] items-baseline gap-4 border-b border-border py-6 md:grid-cols-12 md:gap-6 md:py-8"
            >
              <span className="display text-4xl tabular-nums text-muted-foreground md:col-span-2 md:text-6xl">
                {String(grade.id).padStart(2, "0")}
              </span>
              <span className="min-w-0 md:col-span-5">
                <span className="block text-2xl font-medium tracking-tight transition-transform duration-700 ease-inertia group-hover:translate-x-2 md:text-3xl">
                  {grade.name}
                </span>
                <Meta className="mt-2 md:hidden">{grade.students} students</Meta>
              </span>
              <Meta className="hidden md:col-span-2 md:block">{grade.students} students</Meta>
              <Meta className="hidden md:col-span-2 md:block">{grade.nextClass}</Meta>
              <ArrowUpRight
                size={20}
                strokeWidth={1.25}
                className="justify-self-end transition-transform duration-700 ease-inertia group-hover:translate-x-1 group-hover:-translate-y-1 md:col-span-1"
              />
            </Link>
          </FadeRise>
        ))}
      </ul>
    </div>
  );
}
