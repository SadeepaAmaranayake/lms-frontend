import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import MaterialCard from "../components/MaterialCard";
import MaterialPreviewDrawer from "../components/MaterialPreviewDrawer";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById, studentPapers } from "../data/studentMockData";
import { matchesSubject, subjectChips } from "../lib/catalog";

export default function StudentPapers() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [previewing, setPreviewing] = useState(null);
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const records = studentPapers.filter((paper) => paper.grade === student.grade);
  const searchText = search.trim().toLowerCase();
  const filteredRecords = records.filter(
    (paper) =>
      matchesSubject(paper, subject) &&
      `${paper.title} ${paper.subject} ${paper.year} ${paper.paperType}`.toLowerCase().includes(searchText),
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

      <div className="mt-6">
        <DevStateControls value={pageState} onChange={setPageState} />
        <SearchField
          id="paper-search"
          label={t("searchPapers")}
          value={search}
          onChange={setSearch}
          placeholder={t("searchPapers")}
          chips={subjectChips(records, t)}
          activeChip={subject}
          onChipChange={setSubject}
        />
      </div>

      <div className="mt-6">
        <PageState state={visibleState} onRetry={() => setPageState("success")}>
          <ul className="surface-card">
            {filteredRecords.map((paper, index) => (
              <MaterialCard
                key={paper.id}
                material={paper}
                paymentStatus={student.paymentStatus}
                type="Paper"
                index={index}
                onOpen={setPreviewing}
              />
            ))}
          </ul>
        </PageState>
      </div>

      <MaterialPreviewDrawer material={previewing} type="Paper" student={student} onClose={() => setPreviewing(null)} />
    </div>
  );
}
