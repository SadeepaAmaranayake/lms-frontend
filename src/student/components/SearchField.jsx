import { Search, X } from "lucide-react";
import useLanguage from "../../i18n/useLanguage";

/**
 * Boxed search with an icon, a 44px clear button and optional subject chips.
 * Original props stay compatible; `chips`, `activeChip`, `onChipChange` are optional.
 */
export default function SearchField({
  id,
  label,
  value,
  onChange,
  placeholder,
  visibleLabel = false,
  chips,
  activeChip = "all",
  onChipChange,
}) {
  const { t } = useLanguage();

  return (
    <div className="surface-card p-3 sm:p-4">
      <label htmlFor={id} className={visibleLabel ? "meta mb-2 block" : "sr-only"}>
        {label}
      </label>
      <div className="relative">
        <Search
          size={16}
          strokeWidth={1.5}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-stone"
        />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="field pr-12 pl-10 text-[15px] [&::-webkit-search-cancel-button]:appearance-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label={t("clearSearch")}
            className="absolute top-0 right-0 grid size-11 place-items-center text-stone transition-colors duration-150 hover:text-ink"
          >
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
      </div>

      {chips?.length > 0 && (
        <div role="group" aria-label={t("filterBySubject")} className="mt-3 flex flex-wrap gap-2">
          {chips.map((chip) => {
            const active = chip.value === activeChip;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChipChange?.(chip.value)}
                className={`min-h-11 border px-3 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors duration-150 ${
                  active
                    ? "border-brand bg-brand-soft text-brand"
                    : "border-hairline bg-surface text-stone hover:border-ink hover:text-ink"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
