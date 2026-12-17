import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import MaterialCard from "../components/MaterialCard";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById, studentPapers } from "../data/studentMockData";

export default function StudentPapers() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const records = studentPapers.filter((paper) => paper.grade === student.grade);
  const filteredRecords = records.filter((paper) =>
    `${paper.title} ${paper.subject} ${paper.year} ${paper.paperType}`.toLowerCase().includes(search.toLowerCase()),
  );
  const contentState = records.length === 0 ? "empty" : filteredRecords.length === 0 ? "no-results" : "success";
  const visibleState = pageState === "success" ? contentState : pageState;

  return (
    <div>
      <StudentPageHeader
        eyebrow={t("grade", { grade: student.grade })}
        title={t("papers")}
        description={t("papersDescription")}
      />

      <DevStateControls value={pageState} onChange={setPageState} />
      <SearchField id="paper-search" label={t("searchPapers")} value={search} onChange={setSearch} placeholder={t("searchPapers")} />

      <div className="mt-16">
        <PageState state={visibleState} onRetry={() => setPageState("success")}>
          <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {filteredRecords.map((paper, index) => (
              <MaterialCard key={paper.id} material={paper} paymentStatus={student.paymentStatus} type="Paper" index={index} />
            ))}
          </div>
        </PageState>
      </div>
    </div>
  );
}
