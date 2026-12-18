import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { adminNav } from "../data/adminNav";
import { grades, students } from "../data/mockData";

const SECTIONS = [
  {
    id: "workspace",
    label: "Workspace",
    items: adminNav.map((item) => ({ key: `nav-${item.to}`, label: item.label, meta: item.to, to: item.to })),
  },
  {
    id: "grades",
    label: "Class Groups",
    items: grades.map((grade) => ({
      key: `grade-${grade.id}`,
      label: grade.name,
      meta: `${grade.students} students · ${grade.nextClass}`,
      to: `/students?grade=${grade.id}`,
    })),
  },
  {
    id: "students",
    label: "Students",
    items: students.map((student) => ({
      key: `student-${student.id}`,
      label: student.name,
      meta: `Grade ${student.grade} · ${student.phone}`,
      to: `/students?grade=${student.grade}`,
    })),
  },
];

/**
 * ⌘K / Ctrl+K quick jump to any admin route, grade or student.
 * Combobox pattern: focus stays in the input, aria-activedescendant
 * points at the highlighted option.
 */
export default function CommandPalette({ open, onOpenChange }) {
  const navigate = useNavigate();
  const listboxId = useId();
  const optionRefs = useRef(new Map());
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  // Every close path (Escape, backdrop, shortcut, selection) goes through
  // here, so the next open always starts clean.
  function handleOpenChange(nextOpen) {
    setQuery("");
    setActiveIndex(0);
    onOpenChange(nextOpen);
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuery("");
        setActiveIndex(0);
        onOpenChange(!open);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const { groups, flat } = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const flatItems = [];
    const visibleGroups = SECTIONS.map((section) => {
      const items = section.items.filter((item) =>
        `${item.label} ${item.meta}`.toLowerCase().includes(needle),
      );
      const indexed = items.map((item) => {
        const entry = { ...item, index: flatItems.length };
        flatItems.push(entry);
        return entry;
      });
      return { ...section, items: indexed };
    }).filter((section) => section.items.length > 0);

    return { groups: visibleGroups, flat: flatItems };
  }, [query]);

  const safeIndex = flat.length === 0 ? -1 : Math.min(activeIndex, flat.length - 1);
  const activeItem = safeIndex >= 0 ? flat[safeIndex] : null;

  useEffect(() => {
    if (activeItem) optionRefs.current.get(activeItem.key)?.scrollIntoView({ block: "nearest" });
  }, [activeItem]);

  function select(item) {
    if (!item) return;
    handleOpenChange(false);
    navigate(item.to);
  }

  function handleInputKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (flat.length ? (Math.min(current, flat.length - 1) + 1) % flat.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        flat.length ? (Math.min(current, flat.length - 1) - 1 + flat.length) % flat.length : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      select(activeItem);
    }
  }

  const optionId = (item) => `${listboxId}-${item.index}`;

  return (
    <Dialog.Root open={Boolean(open)} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop fixed inset-0 z-[70] bg-ink/30" />
        <Dialog.Popup
          aria-modal="true"
          className="dialog-popup fixed top-[12svh] left-1/2 z-[70] flex max-h-[70svh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 flex-col overflow-hidden rounded-xl border border-hairline bg-surface shadow-[var(--shadow-overlay)] outline-none"
        >
          <Dialog.Title className="sr-only">Search workspace</Dialog.Title>

          <div className="flex min-h-12 shrink-0 items-center gap-3 border-b border-hairline px-4">
            <Search size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-stone" />
            <input
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listboxId}
              aria-activedescendant={activeItem ? optionId(activeItem) : undefined}
              aria-autocomplete="list"
              aria-label="Search pages, grades and students"
              placeholder="Jump to a page, grade or student…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              className="min-h-12 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-stone focus-visible:outline-none"
            />
          </div>

          <div id={listboxId} role="listbox" aria-label="Results" className="min-h-0 flex-1 overflow-y-auto py-2">
            {groups.length === 0 && (
              <p className="px-4 py-8 text-center text-sm text-stone">No matches for “{query}”.</p>
            )}

            {groups.map((group) => (
              <div key={group.id} role="group" aria-labelledby={`${listboxId}-${group.id}`} className="pb-1">
                <p id={`${listboxId}-${group.id}`} className="px-4 pt-3 pb-1.5 text-xs font-semibold text-stone">
                  {group.label}
                </p>
                {group.items.map((item) => {
                  const active = item.index === safeIndex;
                  return (
                    <div
                      key={item.key}
                      id={optionId(item)}
                      role="option"
                      aria-selected={active}
                      ref={(node) => {
                        if (node) optionRefs.current.set(item.key, node);
                        else optionRefs.current.delete(item.key);
                      }}
                      onMouseMove={() => setActiveIndex(item.index)}
                      onClick={() => select(item)}
                      className={`mx-2 flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 transition-colors duration-150 ${
                        active ? "bg-brand-soft text-ink" : "text-ink"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">{item.label}</span>
                        <span className="block truncate text-xs text-stone tabular-nums">{item.meta}</span>
                      </span>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`shrink-0 ${active ? "text-brand" : "text-transparent"}`}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex shrink-0 flex-wrap gap-x-4 gap-y-1 border-t border-hairline bg-paper px-4 py-2.5 text-xs text-stone">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>Esc Close</span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
