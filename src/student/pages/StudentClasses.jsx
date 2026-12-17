import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import ClassCard from "../components/ClassCard";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import ZoomJoinModal from "../components/ZoomJoinModal";
import { getStudentById, studentClasses } from "../data/studentMockData";
import { matchesSubject, subjectChips } from "../lib/catalog";

export default function StudentClasses() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [joining, setJoining] = useState(null);
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const gradeClasses = studentClasses.filter((classItem) => classItem.grade === student.grade);
  const filteredClasses = gradeClasses.filter(
    (classItem) =>
      matchesSubject(classItem, subject) &&
      `${classItem.subject} ${classItem.teacher}`.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const contentState =
    gradeClasses.length === 0 ? "empty" : filteredClasses.length === 0 ? "no-results" : "success";
  const visibleState = pageState === "success" ? contentState : pageState;

  return (
    <div>
      <StudentPageHeader
        eyebrow={t("grade", { grade: student.grade })}
        title={t("classes")}
        description={t("classesDescription")}
      />

      <div className="mt-6">
        <DevStateControls value={pageState} onChange={setPageState} />
        <SearchField
          id="class-search"
          label={t("searchClasses")}
          value={search}
          onChange={setSearch}
          placeholder={t("searchClasses")}
          chips={subjectChips(gradeClasses, t)}
          activeChip={subject}
          onChipChange={setSubject}
        />
      </div>

      <div className="mt-6">
        <PageState state={visibleState} onRetry={() => setPageState("success")}>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredClasses.map((classItem) => (
              <li key={classItem.id} className="grid">
                <ClassCard classItem={classItem} onJoin={setJoining} />
              </li>
            ))}
          </ul>
        </PageState>
      </div>

      <ZoomJoinModal classItem={joining} student={student} onClose={() => setJoining(null)} />
    </div>
  );
}
