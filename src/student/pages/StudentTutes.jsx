import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import MaterialCard from "../components/MaterialCard";
import MaterialPreviewDrawer from "../components/MaterialPreviewDrawer";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById, studentTutes } from "../data/studentMockData";
import { matchesSubject, subjectChips } from "../lib/catalog";

export default function StudentTutes() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [previewing, setPreviewing] = useState(null);
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const records = studentTutes.filter((tute) => tute.grade === student.grade);

  const searchText = search.trim().toLowerCase();
  const filteredRecords = records.filter(
    (record) =>
      matchesSubject(record, subject) &&
      `${record.title} ${record.subject}`.toLowerCase().includes(searchText),
  );

  const contentState = records.length === 0 ? "empty" : filteredRecords.length === 0 ? "no-results" : "success";
  const visibleState = pageState === "success" ? contentState : pageState;

  function handleRetry() {
    setPageState("loading");
    setTimeout(() => {
      setPageState("success");
    }, 800);
  }

  return (
    <div>
      <StudentPageHeader
        eyebrow={t("grade", { grade: student.grade })}
        title={t("tutes")}
        description={t("tutesDescription", { grade: student.grade })}
      />

      <div className="mt-6">
        <DevStateControls value={pageState} onChange={setPageState} />
        <SearchField
          id="tute-search"
          label={t("searchTutesLabel")}
          value={search}
          onChange={setSearch}
          placeholder={t("searchTutes")}
          chips={subjectChips(records, t)}
          activeChip={subject}
          onChipChange={setSubject}
        />
      </div>

      <div className="mt-6">
        <PageState state={visibleState} onRetry={handleRetry}>
          <ul className="surface-card">
            {filteredRecords.map((record, index) => (
              <MaterialCard
                key={record.id}
                material={record}
                paymentStatus={student.paymentStatus}
                type="Tute"
                index={index}
                onOpen={setPreviewing}
              />
            ))}
          </ul>
        </PageState>
      </div>

      <MaterialPreviewDrawer material={previewing} type="Tute" student={student} onClose={() => setPreviewing(null)} />
    </div>
  );
}
