import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import classroom from "../assets/teacher-classroom.jpg";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { FadeRise, Media, Meta, PageIntro, RevealText, Section } from "../components/editorial";
import { announcements, grades, payments, students } from "../data/mockData";

export default function Dashboard() {
  const totalStudents = grades.reduce((sum, grade) => sum + grade.students, 0);
  const paid = payments.filter((payment) => payment.status === "Paid").length;
  const published = announcements.filter((item) => item.status === "Published").length;

  return (
    <div>
      <PageIntro
        index="01"
        eyebrow="Overview"
        title="Good morning, Teacher."
        description="The current picture across every class group, payment and notice."
      />

      <section className="grid gap-x-6 gap-y-14 rhythm-b sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total students" value={totalStudents} note="Across Grades 6–13" />
        <StatCard label="Active grades" value={grades.length} note="Eight class groups" delay={80} />
        <StatCard label="Payments recorded" value={`${paid}/${payments.length}`} note="September sample" delay={160} />
        <StatCard label="Published notices" value={published} note="Visible in mock data" delay={240} />
      </section>

      <Section index="02" label="Recent students" note="Mock records">
        <ul className="border-t border-foreground">
          {students.slice(0, 4).map((student, index) => (
            <FadeRise
              as="li"
              key={student.id}
              delay={index * 70}
              className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b border-border py-5"
            >
              <Meta>{String(index + 1).padStart(2, "0")}</Meta>
              <div className="min-w-0">
                <p className="truncate text-xl font-medium tracking-tight md:text-2xl">{student.name}</p>
                <Meta className="mt-1">Grade {student.grade}</Meta>
              </div>
              <StatusBadge value={student.status} />
            </FadeRise>
          ))}
        </ul>
        <Link to="/students" className="meta link-quiet mt-6 inline-flex items-center gap-2 text-foreground">
          All students <ArrowUpRight size={12} strokeWidth={1.5} />
        </Link>
      </Section>

      <Section index="03" label="Next class" note="Wednesday" tone="obsidian" className="-mb-24">
        <div className="grid gap-10 lg:grid-cols-9 lg:gap-6">
          <div className="lg:col-span-4">
            <RevealText as="h2" className="display text-6xl md:text-8xl">
              Grade 8
            </RevealText>
            <FadeRise delay={200} className="mt-8 space-y-4 border-t border-border pt-4">
              <div className="flex justify-between gap-4">
                <Meta>Time</Meta>
                <Meta className="text-foreground">16:00 — 18:00</Meta>
              </div>
              <div className="flex justify-between gap-4">
                <Meta>Session</Meta>
                <Meta className="text-foreground">Theory + questions</Meta>
              </div>
              <div className="flex justify-between gap-4">
                <Meta>Enrolled</Meta>
                <Meta className="text-foreground">51 students</Meta>
              </div>
            </FadeRise>
          </div>
          <figure className="group lg:col-span-5">
            <Media src={classroom} alt="Classroom" ratio="aspect-[4/3]" delay={150} />
            <figcaption className="meta mt-3 flex justify-between">
              <span>Fig. 01 — Classroom</span>
              <span>4:3</span>
            </figcaption>
          </figure>
        </div>
      </Section>
    </div>
  );
}
