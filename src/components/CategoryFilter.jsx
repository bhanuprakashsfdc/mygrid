import { getCategoryIcon } from "./CategoryNavigation";

export default function CategoryFilter({
  categories,
  activeView,
  onSelectView,
  categoryCounts,
}) {
  const filterItems = [
    { id: "all", name: "All", icon: "layout-grid" },
    { id: "featured", name: "Featured", icon: "star" },
    ...categories,
  ];

  return (
    <div className="flex flex-col gap-2.5">
      {/* Compact category dropdown for narrow mobile screens */}
      <div className="sm:hidden">
        <label htmlFor="mobile-category-select" className="sr-only">
          Filter by category
        </label>
        <select
          id="mobile-category-select"
          value={activeView}
          onChange={(event) => onSelectView(event.target.value)}
          className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--primary)] focus:outline-none"
        >
          <option value="all">
            All Websites ({categoryCounts.all ?? 0})
          </option>
          <option value="featured">
            Featured ({categoryCounts.featured ?? 0})
          </option>
          <option value="recent">
            Recently Added ({categoryCounts.recent ?? 0})
          </option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} ({categoryCounts[cat.id] ?? 0})
            </option>
          ))}
        </select>
      </div>

      {/* Horizontal interactive filter tabs */}
      <div
        role="tablist"
        aria-label="Category filters"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
      >
        {filterItems.map((item) => {
          const isActive = activeView === item.id;
          const Icon = getCategoryIcon(item.icon);
          const count = categoryCounts[item.id] ?? 0;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectView(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? "border-[var(--primary-border)] bg-[var(--primary-subtle)] text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] font-medium"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 ${
                  isActive ? "text-[var(--primary)]" : "text-[var(--text-muted)]"
                }`}
                aria-hidden="true"
              />
              <span>{item.name}</span>
              <span
                className={`tabular-nums text-[11px] ${
                  isActive ? "text-[var(--primary)]" : "text-[var(--text-muted)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
