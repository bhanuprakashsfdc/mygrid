import { LayoutGrid, List } from "lucide-react";

export default function ViewToggle({ viewMode, onChangeViewMode }) {
  return (
    <div
      role="group"
      aria-label="Layout view"
      className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] p-0.5 shrink-0"
    >
      <button
        type="button"
        onClick={() => onChangeViewMode("grid")}
        aria-pressed={viewMode === "grid"}
        aria-label="Grid view"
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
          viewMode === "grid"
            ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-xs"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Grid</span>
      </button>

      <button
        type="button"
        onClick={() => onChangeViewMode("list")}
        aria-pressed={viewMode === "list"}
        aria-label="List view"
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
          viewMode === "list"
            ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-xs"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        <List className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">List</span>
      </button>
    </div>
  );
}
