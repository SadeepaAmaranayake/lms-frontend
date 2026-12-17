import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import { FadeRise, Meta } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import LockedContent from "../components/LockedContent";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById, studentCourses } from "../data/studentMockData";

export default function StudentCourses() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const filteredCourses = studentCourses.filter((course) =>
    `${course.title} ${course.subject}`.toLowerCase().includes(search.toLowerCase()),
  );
  const contentState =
    studentCourses.length === 0 ? "empty" : filteredCourses.length === 0 ? "no-results" : "success";
  const visibleState = pageState === "success" ? contentState : pageState;

  return (
    <div>
      <StudentPageHeader eyebrow={t("studentPortal")} title={t("courses")} description={t("coursesDescription")} />

      <DevStateControls value={pageState} onChange={setPageState} />
      <SearchField id="course-search" label={t("searchCourses")} value={search} onChange={setSearch} placeholder={t("searchCourses")} />

      <div className="mt-16">
        <PageState state={visibleState} onRetry={() => setPageState("success")}>
          <ul className="border-t border-foreground">
            {filteredCourses.map((course, index) => {
              const purchased = student.purchasedCourseIds.includes(course.id);

              return (
                <FadeRise
                  as="li"
                  key={course.id}
                  delay={index * 70}
                  className="grid gap-6 border-b border-border py-10 md:grid-cols-12 md:py-14"
                >
                  <div className="md:col-span-3">
                    <Meta className="text-foreground">{String(index + 1).padStart(2, "0")}</Meta>
                    <Meta className="mt-1">{course.subject}</Meta>
                  </div>
                  <div className="md:col-span-5">
                    <h2 className="display text-4xl md:text-5xl">{course.title}</h2>
                    <p className="mt-4 max-w-md text-muted-foreground">{course.description}</p>
                  </div>
                  <div className="md:col-span-4 md:self-end md:justify-self-end">
                    {purchased ? (
                      <button type="button" onClick={() => window.alert(t("courseAlert"))} className="btn">
                        {t("openCourse")}
                        <ArrowUpRight size={16} strokeWidth={1.5} />
                      </button>
                    ) : (
                      <LockedContent reason={t("courseLocked")} />
                    )}
                  </div>
                </FadeRise>
              );
            })}
          </ul>
        </PageState>
      </div>
    </div>
  );
}
