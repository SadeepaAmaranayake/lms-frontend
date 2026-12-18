import { useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import DataTable from "../components/DataTable";
import Drawer from "../components/Drawer";
import PageHeader from "../components/PageHeader";
import ResourceForm from "../components/ResourceForm";
import TableControls from "../components/TableControls";

export default function ResourcePage({
  eyebrow,
  title,
  description,
  action,
  columns,
  rows,
  fields = [],
  searchKeys = [],
  searchPlaceholder = "Search records...",
  filters = [],
  pageSize = 5,
  // Fixed filter applied before search and filters, e.g. { key: "grade", value: "10" }.
  scope = null,
  // Values pre-filled into the create form, e.g. the selected grade.
  createDefaults = {},
  // Rendered between the header and the search controls (e.g. a grade picker).
  children,
}) {
  const [records, setRecords] = useState(() => rows);
  const [editor, setEditor] = useState(null);
  // The drawer slides out after `editor` clears, so it renders from the last
  // opened editor. `session` gives every open a fresh form (new React key).
  const [formEditor, setFormEditor] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [notice, setNotice] = useState("");

  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState({});
  const [sortConfig, setSortConfig] = useState({
    key: columns[0].key,
    direction: "asc",
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Back to page 1 whenever the scope changes (adjusting state during render,
  // no effect needed).
  const scopeId = scope ? `${scope.key}:${scope.value}` : "";
  const [previousScopeId, setPreviousScopeId] = useState(scopeId);
  if (scopeId !== previousScopeId) {
    setPreviousScopeId(scopeId);
    setCurrentPage(1);
  }

  const scopedRecords = scope
    ? records.filter((record) => String(record[scope.key]) === String(scope.value))
    : records;

  const searchText = search.trim().toLowerCase();

  const searchedRecords = scopedRecords.filter((record) => {
    if (!searchText || searchKeys.length === 0) {
      return true;
    }

    return searchKeys.some((key) =>
      String(record[key] ?? "")
        .toLowerCase()
        .includes(searchText),
    );
  });

  const filteredRecords = searchedRecords.filter((record) =>
    filters.every((filter) => {
      const selectedValue = filterValues[filter.key];

      if (!selectedValue) {
        return true;
      }

      return String(record[filter.key]) === selectedValue;
    }),
  );

  const sortedRecords = [...filteredRecords].sort((first, second) => {
    const firstValue = first[sortConfig.key] ?? "";
    const secondValue = second[sortConfig.key] ?? "";

    const result = String(firstValue).localeCompare(
      String(secondValue),
      undefined,
      {
        numeric: true,
        sensitivity: "base",
      },
    );

    return sortConfig.direction === "asc" ? result : -result;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(sortedRecords.length / pageSize),
  );

  const visiblePage = Math.min(currentPage, totalPages);
  const startIndex = (visiblePage - 1) * pageSize;
  const paginatedRecords = sortedRecords.slice(
    startIndex,
    startIndex + pageSize,
  );

  const initialValues = formEditor?.row ?? {
    ...Object.fromEntries(fields.map((field) => [field.key, field.defaultValue ?? ""])),
    ...createDefaults,
  };

  function handleSearchChange(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleFilterChange(key, value) {
    setFilterValues((current) => ({
      ...current,
      [key]: value,
    }));

    setCurrentPage(1);
  }

  function handleSort(key) {
    setSortConfig((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc"
          ? "desc"
          : "asc",
    }));

    setCurrentPage(1);
  }

  function openEditor(nextEditor) {
    setNotice("");
    setEditor(nextEditor);
    setFormEditor((current) => ({ ...nextEditor, session: (current?.session ?? 0) + 1 }));
  }

  function openCreateForm() {
    openEditor({ mode: "create", row: null });
  }

  function openEditForm(row) {
    openEditor({ mode: "edit", row });
  }

  function saveRecord(values) {
    if (editor.mode === "edit") {
      setRecords((current) =>
        current.map((row) =>
          row.id === editor.row.id
            ? { ...row, ...values }
            : row,
        ),
      );

      setNotice("Record updated temporarily.");
    } else {
      setRecords((current) => [
        {
          id: crypto.randomUUID(),
          ...values,
        },
        ...current,
      ]);

      setNotice("Record added temporarily.");
    }

    setEditor(null);
  }

  function deleteRecord() {
    setRecords((current) =>
      current.filter((row) => row.id !== deleteTarget.id),
    );

    setDeleteTarget(null);
    setNotice("Record deleted temporarily.");
  }

  const targetName =
    deleteTarget?.name ??
    deleteTarget?.title ??
    deleteTarget?.student ??
    deleteTarget?.topic ??
    "this record";

  const noMatches =
    scopedRecords.length > 0 && filteredRecords.length === 0;

  const isEditing = formEditor?.mode === "edit";

  return (
    <div>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={action}
        onAction={openCreateForm}
      />

      {notice && (
        <div
          role="status"
          className="mt-5 flex items-center justify-between gap-4 rounded-lg border border-success-border bg-success-soft py-1 pr-1 pl-4 text-sm text-success"
        >
          <span className="py-2">{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            className="min-h-11 shrink-0 rounded-md px-3 text-sm font-medium text-success transition-colors duration-150 hover:bg-success-border/40"
          >
            Dismiss
          </button>
        </div>
      )}

      {children}

      <div className="mt-5">
        <TableControls
          searchValue={search}
          onSearchChange={handleSearchChange}
          searchPlaceholder={searchPlaceholder}
          filters={filters}
          filterValues={filterValues}
          onFilterChange={handleFilterChange}
        />
      </div>

      <div className="mt-5">
        <DataTable
          columns={columns}
          rows={paginatedRecords}
          onEdit={openEditForm}
          onDelete={setDeleteTarget}
          sortConfig={sortConfig}
          onSort={handleSort}
          emptyTitle={
            noMatches
              ? "No records match your search or filters"
              : `No ${title.toLowerCase()} yet`
          }
        />

        <div className="mt-3 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta tabular-nums">
            Showing {paginatedRecords.length} of {filteredRecords.length} records
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={visiblePage === 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              className="min-h-10 rounded-lg border border-hairline bg-surface px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface"
            >
              ← Prev
            </button>
            <span className="meta px-2 tabular-nums">
              {visiblePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={visiblePage === totalPages}
              onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
              className="min-h-10 rounded-lg border border-hairline bg-surface px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface"
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      <p className="meta mt-4 text-xs">Changes are temporary and reset when the page reloads.</p>

      <Drawer
        open={Boolean(editor)}
        eyebrow={isEditing ? "Edit record" : "New record"}
        title={isEditing ? `Edit ${title}` : action}
        description="Changes update local prototype data until backend APIs are connected."
        width="md"
        onClose={() => setEditor(null)}
      >
        {formEditor && (
          <ResourceForm
            key={`${formEditor.mode}-${formEditor.row?.id ?? "new"}-${formEditor.session}`}
            fields={fields}
            initialValues={initialValues}
            records={records}
            editingId={formEditor.row?.id ?? null}
            onSubmit={saveRecord}
            onCancel={() => setEditor(null)}
            submitLabel={isEditing ? "Save changes" : action}
          />
        )}
      </Drawer>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete record?"
        description={`Delete ${targetName}? This only removes the temporary record.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={deleteRecord}
      />
    </div>
  );
}
