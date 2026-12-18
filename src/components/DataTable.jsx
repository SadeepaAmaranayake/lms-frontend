import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import StatusBadge from "./StatusBadge";

function SortMark({ active, direction }) {
  if (!active) {
    return (
      <ArrowUpDown
        size={12}
        strokeWidth={1.5}
        aria-hidden="true"
        className="opacity-0 transition-opacity duration-150 group-hover:opacity-100"
      />
    );
  }
  const Icon = direction === "asc" ? ArrowUp : ArrowDown;
  return <Icon size={12} strokeWidth={1.75} aria-hidden="true" />;
}

export default function DataTable({ columns, rows, onEdit, onDelete, emptyTitle, sortConfig, onSort }) {
  if (rows.length === 0) {
    return (
      <div className="surface-card px-6 py-14 text-center">
        <p className="text-lg font-semibold tracking-tight text-ink">{emptyTitle}</p>
        <p className="mt-1.5 text-sm text-stone">Adjust the search or filters, or add a new record.</p>
      </div>
    );
  }

  const showActions = Boolean(onEdit || onDelete);

  return (
    <div className="surface-card overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead className="border-b border-hairline bg-paper">
          <tr>
            {columns.map((column) => {
              const isActive = sortConfig?.key === column.key;

              return (
                <th
                  key={column.key}
                  scope="col"
                  className="px-4 font-medium"
                  aria-sort={isActive ? (sortConfig.direction === "asc" ? "ascending" : "descending") : undefined}
                >
                  <button
                    type="button"
                    onClick={() => onSort(column.key)}
                    className={`group inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-stone transition-colors duration-150 hover:text-ink ${
                      isActive ? "text-brand" : ""
                    }`}
                  >
                    {column.label}
                    <SortMark active={isActive} direction={sortConfig?.direction} />
                  </button>
                </th>
              );
            })}
            {showActions && (
              <th scope="col" className="px-4 text-right text-xs font-semibold text-stone">
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-hairline transition-colors duration-150 last:border-b-0 hover:bg-surface-subtle/60"
            >
              {columns.map((column, columnIndex) => (
                <td
                  key={column.key}
                  className={`px-4 py-3 text-sm tabular-nums ${
                    columnIndex === 0 ? "font-medium text-ink" : "text-stone"
                  }`}
                >
                  {column.badge ? (
                    <StatusBadge value={row[column.key]} />
                  ) : column.grade ? (
                    `Grade ${row[column.key]}`
                  ) : (
                    row[column.key]
                  )}
                </td>
              ))}

              {showActions && (
                <td className="px-2 py-1 text-right">
                  <div className="flex justify-end gap-1">
                    {onEdit && (
                      <button
                        type="button"
                        onClick={() => onEdit(row)}
                        aria-label={`Edit ${row.name ?? row.title ?? row.student ?? row.topic ?? "record"}`}
                        className="min-h-11 rounded-lg px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle"
                      >
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        onClick={() => onDelete(row)}
                        aria-label={`Delete ${row.name ?? row.title ?? row.student ?? row.topic ?? "record"}`}
                        className="min-h-11 rounded-lg px-3 text-sm font-medium text-danger transition-colors duration-150 hover:bg-danger-soft"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
