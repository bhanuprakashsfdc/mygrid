import {
  Briefcase,
  Building2,
  ChartNoAxesCombined,
  Clock,
  Code,
  Folder,
  GraduationCap,
  LayoutGrid,
  Newspaper,
  PlayCircle,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

const ICON_MAP = {
  "layout-grid": LayoutGrid,
  star: Star,
  clock: Clock,
  briefcase: Briefcase,
  code: Code,
  sparkles: Sparkles,
  "chart-no-axes-combined": ChartNoAxesCombined,
  newspaper: Newspaper,
  users: Users,
  "play-circle": PlayCircle,
  "shopping-bag": ShoppingBag,
  "graduation-cap": GraduationCap,
  "building-2": Building2,
  folder: Folder,
};

export function getCategoryIcon(iconName) {
  return ICON_MAP[iconName] || Folder;
}

export default function CategoryNavigation({
  categories,
  activeView,
  onSelectView,
  categoryCounts,
  collapsed = false,
}) {
  const primaryItems = [
    { id: "all", name: "All Websites", icon: "layout-grid" },
    { id: "featured", name: "Featured", icon: "star" },
    { id: "recent", name: "Recently Added", icon: "clock" },
  ];

  const renderNavButton = (item) => {
    const Icon = getCategoryIcon(item.icon);
    const isActive = activeView === item.id;
    const count = categoryCounts[item.id] ?? 0;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onSelectView(item.id)}
        aria-current={isActive ? "page" : undefined}
        aria-label={collapsed ? `${item.name} (${count})` : undefined}
        title={collapsed ? `${item.name} (${count})` : undefined}
        className={`group flex w-full items-center rounded-lg text-sm transition-colors duration-150 whitespace-nowrap ${
          collapsed ? "justify-center px-2 py-2.5" : "justify-between px-3 py-2"
        } ${
          isActive
            ? "bg-[var(--primary-subtle)] text-[var(--text-primary)] font-semibold border border-[var(--primary-border)]"
            : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] border border-transparent font-normal"
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <Icon
            className={`h-4 w-4 shrink-0 transition-colors ${
              isActive
                ? "text-[var(--primary)]"
                : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
            }`}
            aria-hidden="true"
          />
          {!collapsed && <span className="truncate">{item.name}</span>}
        </span>

        {!collapsed && (
          <span
            className={`ml-2 text-xs tabular-nums shrink-0 ${
              isActive
                ? "text-[var(--primary)] font-medium"
                : "text-[var(--text-muted)]"
            }`}
          >
            {count}
          </span>
        )}
      </button>
    );
  };

  return (
    <nav aria-label="Directory navigation" className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        {primaryItems.map(renderNavButton)}
      </div>

      <div className="flex flex-col gap-1">
        {!collapsed ? (
          <div className="px-3 pb-1 text-xs font-medium text-[var(--text-muted)]">
            Categories
          </div>
        ) : (
          <div
            className="mx-auto my-1 h-px w-6 bg-[var(--border)]"
            aria-hidden="true"
          />
        )}
        {categories.map(renderNavButton)}
      </div>
    </nav>
  );
}
