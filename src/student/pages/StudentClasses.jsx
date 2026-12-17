import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import { ArrowUpRight } from "lucide-react";
import { FadeRise, Meta } from "../../components/editorial";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById, studentClasses } from "../data/studentMockData";

export default function StudentClasses() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const gradeClasses = studentClasses.filter((classItem) => classItem.grade === student.grade);
  const filteredClasses = gradeClasses.filter((classItem) =>
    `${classItem.subject} ${classItem.teacher}`.toLowerCase().includes(search.toLowerCase()),
  );
  const contentState =
    gradeClasses.length === 0 ? "empty" : filteredClasses.length === 0 ? "no-results" : "success";
  const visibleState = pageState === "success" ? contentState : pageState;

  function handleJoin() {
    window.alert(t("zoomAlert"));
  }

  return (
    <div>
      <StudentPageHeader
        eyebrow={t("grade", { grade: student.grade })}
        title={t("classes")}
        description={t("classesDescription")}
      />

      <DevStateControls value={pageState} onChange={setPageState} />
      <SearchField id="class-search" label={t("searchClasses")} value={search} onChange={setSearch} placeholder={t("searchClasses")} />

      <div className="mt-16">
        <PageState state={visibleState} onRetry={() => setPageState("success")}>
          <ul className="border-t border-foreground">
            {filteredClasses.map((classItem, index) => (
              <FadeRise
                as="li"
                key={classItem.id}
                delay={index * 60}
                className="group grid grid-cols-[3rem_1fr] gap-x-4 gap-y-4 border-b border-border py-8 md:grid-cols-12 md:items-baseline md:gap-6 md:py-10"
              >
                <Meta className="text-foreground md:col-span-1">{String(index + 1).padStart(2, "0")}</Meta>
                <div className="min-w-0 md:col-span-5">
                  <h2 className="display text-3xl transition-transform duration-700 ease-inertia group-hover:translate-x-2 md:text-5xl">
                    {classItem.subject}
                  </h2>
                  <p className="mt-3 text-muted-foreground">{classItem.teacher}</p>
                </div>
                <div className="col-start-2 md:col-span-3 md:col-start-7">
                  <Meta className="text-foreground">{classItem.date}</Meta>
                  <Meta className="mt-1">{classItem.time}</Meta>
                </div>
                <div className="col-start-2 md:col-span-3 md:col-start-10 md:justify-self-end">
                  {classItem.zoomAvailable ? (
                    <button
                      type="button"
                      onClick={() => handleJoin(classItem)}
                      className="meta link-quiet inline-flex items-center gap-2 text-foreground"
                    >
                      {t("openZoom")}
                      <ArrowUpRight size={12} strokeWidth={1.5} />
                    </button>
                  ) : (
                    <Meta>{t("zoomUnavailable")}</Meta>
                  )}
                </div>
              </FadeRise>
            ))}
          </ul>
        </PageState>
      </div>
    </div>
  );
}
