import { Search } from "lucide-react";

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="pointer-events-none absolute top-1/2 right-3.5 size-3 -translate-y-1/2 text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M2 4.25 6 8.25l4-4" strokeLinecap="square" />
    </svg>
  );
}

export default function TableControls({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  filters,
  filterValues,
  onFilterChange,
}) {
  const hasActiveFilters =
    searchValue.trim() !== "" || filters.some((filter) => Boolean(filterValues[filter.key]));

  function clearAll() {
    onSearchChange("");
    filters.forEach((filter) => onFilterChange(filter.key, ""));
  }

  return (
    <div className="surface-card flex flex-col gap-3 p-4 md:flex-row md:items-end">
      <div className="min-w-0 flex-1">
        <label htmlFor="table-search" className="meta block">
          Search
        </label>
        <div className="relative mt-1.5">
          <Search
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-stone"
          />
          <input
            id="table-search"
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="field pl-10 text-[15px]"
          />
        </div>
      </div>

      {filters.map((filter) => (
        <div key={filter.key} className="md:w-56">
          <label htmlFor={`filter-${filter.key}`} className="meta block">
            {filter.label}
          </label>
          <div className="relative mt-1.5">
            <select
              id={`filter-${filter.key}`}
              value={filterValues[filter.key] ?? ""}
              onChange={(event) => onFilterChange(filter.key, event.target.value)}
              className="field cursor-pointer appearance-none pr-10 text-[15px]"
            >
              <option value="">All {filter.label.toLowerCase()}</option>
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <Chevron />
          </div>
        </div>
      ))}

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="meta min-h-11 shrink-0 self-start px-3 text-brand transition-colors duration-150 hover:bg-brand-soft md:self-auto"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
