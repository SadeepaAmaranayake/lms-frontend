import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import ClassCard from "../components/ClassCard";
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
          <div className="grid gap-x-6 gap-y-16 lg:grid-cols-2">
            {filteredClasses.map((classItem, index) => (
              <ClassCard key={classItem.id} classItem={classItem} onJoin={handleJoin} delay={index * 70} />
            ))}
          </div>
        </PageState>
      </div>
    </div>
  );
}
