import { useState } from "react";
import DevStateControls from "../../components/DevStateControls";
import PageState from "../../components/PageState";
import useLanguage from "../../i18n/useLanguage";
import MaterialCard from "../components/MaterialCard";
import SearchField from "../components/SearchField";
import StudentPageHeader from "../components/StudentPageHeader";
import { getStudentById, studentTutes } from "../data/studentMockData";

export default function StudentTutes() {
  const [pageState, setPageState] = useState("success");
  const [search, setSearch] = useState("");
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const records = studentTutes.filter((tute) => tute.grade === student.grade);

  const filteredRecords = records.filter((record) => {
    const searchText = search.toLowerCase();
    return record.title.toLowerCase().includes(searchText) || record.subject.toLowerCase().includes(searchText);
  });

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

      <DevStateControls value={pageState} onChange={setPageState} />
      <SearchField id="tute-search" label={t("searchTutesLabel")} value={search} onChange={setSearch} placeholder={t("searchTutes")} visibleLabel />

      <div className="mt-16">
        <PageState state={visibleState} onRetry={handleRetry}>
          <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {filteredRecords.map((record, index) => (
              <MaterialCard key={record.id} material={record} paymentStatus={student.paymentStatus} type="Tute" index={index} />
            ))}
          </div>
        </PageState>
      </div>
    </div>
  );
}
