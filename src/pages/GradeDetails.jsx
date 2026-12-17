import { Link, useParams } from "react-router";
import StatCard from "../components/StatCard";
import { FadeRise, Meta, PageIntro, Section } from "../components/editorial";
import { grades, students, timetable, tutes } from "../data/mockData";

export default function GradeDetails() {
  const { gradeNumber } = useParams();
  const number = Number(gradeNumber);
  const grade = grades.find((item) => item.id === number);

  if (!grade) {
    return <p className="text-destructive">That grade does not exist.</p>;
  }

  const gradeStudents = students.filter((item) => item.grade === number);
  const classes = timetable.filter((item) => item.grade === number);
  const materials = tutes.filter((item) => item.grade === number);

  return (
    <div>
      <Link to="/grades" className="meta link-quiet mb-10 inline-block text-foreground">
        ← All grades
      </Link>

      <PageIntro
        index={`02.${String(grade.id).padStart(2, "0")}`}
        eyebrow="Class group"
        title={grade.name}
        description="Temporary overview for this class group."
      />

      <section className="grid gap-x-6 gap-y-14 pb-16 sm:grid-cols-3 md:pb-24">
        <StatCard label="Total students" value={grade.students} note={`${gradeStudents.length} sample records shown`} />
        <StatCard label="Scheduled classes" value={classes.length} note={grade.nextClass} delay={80} />
        <StatCard label="Tutes" value={materials.length} note="Published and draft" delay={160} />
      </section>

      <Section index="01" label="Sample students">
        {gradeStudents.length > 0 ? (
          <ul className="border-t border-foreground">
            {gradeStudents.map((student, index) => (
              <FadeRise
                as="li"
                key={student.id}
                delay={index * 60}
                className="flex items-baseline justify-between gap-4 border-b border-border py-5"
              >
                <span className="text-xl font-medium tracking-tight">{student.name}</span>
                <Meta>{student.phone}</Meta>
              </FadeRise>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">No sample students were added for this grade.</p>
        )}
      </Section>
    </div>
  );
}
