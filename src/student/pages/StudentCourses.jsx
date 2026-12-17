import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import { Meta, Tag } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import LockedContent from "../components/LockedContent";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById, studentCourses } from "../data/studentMockData";
import { formatLkr, matchesSubject, subjectChips, subjectLabel } from "../lib/catalog";

export default function StudentCourses() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const searchText = search.trim().toLowerCase();
  const filteredCourses = studentCourses.filter(
    (course) =>
      matchesSubject(course, subject) && `${course.title} ${course.subject}`.toLowerCase().includes(searchText),
  );
  const contentState =
    studentCourses.length === 0 ? "empty" : filteredCourses.length === 0 ? "no-results" : "success";
  const visibleState = pageState === "success" ? contentState : pageState;

  return (
    <div>
      <StudentPageHeader eyebrow={t("studentPortal")} title={t("courses")} description={t("coursesDescription")} />

      <div className="mt-6">
        <DevStateControls value={pageState} onChange={setPageState} />
        <SearchField
          id="course-search"
          label={t("searchCourses")}
          value={search}
          onChange={setSearch}
          placeholder={t("searchCourses")}
          chips={subjectChips(studentCourses, t)}
          activeChip={subject}
          onChipChange={setSubject}
        />
      </div>

      <div className="mt-6">
        <PageState state={visibleState} onRetry={() => setPageState("success")}>
          <ul className="grid gap-4 md:grid-cols-2">
            {filteredCourses.map((course) => {
              const purchased = student.purchasedCourseIds.includes(course.id);

              return (
                <li key={course.id} className="surface-card flex flex-col">
                  <div className="flex-1 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Tag tone="neutral">{subjectLabel(t, course.subject)}</Tag>
                      <Meta className="tabular-nums">
                        {t("lessonsCount", { count: course.lessonCount })} · {course.totalDuration}
                      </Meta>
                    </div>
                    <h2 className="mt-4 text-xl font-medium tracking-tight text-ink">{course.title}</h2>
                    <p className="mt-1.5 text-sm text-stone">{course.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-base font-medium text-ink tabular-nums">{formatLkr(course.priceLkr)}</span>
                      {purchased && <Tag tone="success">{t("purchased")}</Tag>}
                    </div>
                    {purchased ? (
                      <Link to={`/student/courses/${course.id}`} className="btn">
                        {t("openCourse")}
                        <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    ) : (
                      <div className="w-full">
                        <LockedContent reason={t("courseLocked")} />
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </PageState>
      </div>
    </div>
  );
}
