export default function TableControls({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  filters,
  filterValues,
  onFilterChange,
}) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-6">
        <label htmlFor="table-search" className="meta block">
          Search
        </label>
        <input
          id="table-search"
          type="search"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          className="field mt-2 text-lg"
        />
      </div>

      {filters.map((filter) => (
        <div key={filter.key} className="md:col-span-3">
          <label htmlFor={`filter-${filter.key}`} className="meta block">
            {filter.label}
          </label>
          <select
            id={`filter-${filter.key}`}
            value={filterValues[filter.key] ?? ""}
            onChange={(event) => onFilterChange(filter.key, event.target.value)}
            className="field mt-2 cursor-pointer text-lg"
          >
            <option value="">All {filter.label.toLowerCase()}</option>
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}
