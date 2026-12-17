import EmptyState from "./EmptyState";
import StatusBadge from "./StatusBadge";

function SortMark({ active, direction }) {
  if (!active) return <span className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">↕</span>;
  return <span>{direction === "asc" ? "↑" : "↓"}</span>;
}

export default function DataTable({ columns, rows, onEdit, onDelete, emptyTitle, sortConfig, onSort }) {
  if (rows.length === 0) {
    return <EmptyState title={emptyTitle} />;
  }

  const showActions = Boolean(onEdit || onDelete);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-foreground">
            {columns.map((column) => {
              const isActive = sortConfig?.key === column.key;

              return (
                <th key={column.key} className="py-3 pr-6 font-normal" aria-sort={isActive ? (sortConfig.direction === "asc" ? "ascending" : "descending") : undefined}>
                  <button
                    type="button"
                    onClick={() => onSort(column.key)}
                    className={`group meta inline-flex items-center gap-2 ${isActive ? "text-foreground" : ""}`}
                  >
                    {column.label}
                    <SortMark active={isActive} direction={sortConfig?.direction} />
                  </button>
                </th>
              );
            })}
            {showActions && <th className="meta py-3 text-right font-normal">Actions</th>}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.id}
              className="fade-rise border-b border-border"
              style={{ "--reveal-delay": `${index * 50}ms` }}
            >
              {columns.map((column, columnIndex) => (
                <td
                  key={column.key}
                  className={`py-5 pr-6 align-baseline text-[15px] ${
                    columnIndex === 0 ? "font-medium tracking-tight text-foreground" : "text-muted-foreground"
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
                <td className="py-5 text-right align-baseline">
                  <div className="flex justify-end gap-5">
                    {onEdit && (
                      <button type="button" onClick={() => onEdit(row)} aria-label="Edit record" className="meta link-quiet text-foreground">
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button type="button" onClick={() => onDelete(row)} aria-label="Delete record" className="meta link-quiet text-destructive">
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
