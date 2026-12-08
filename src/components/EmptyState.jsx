import { FolderOpen, Search, Star } from "lucide-react";

const EMPTY_VARIANTS = {
  search: {
    icon: Search,
    title: "No websites found",
    description: "Try another search or check a different category.",
    actionLabel: "Clear search",
  },
  featured: {
    icon: Star,
    title: "No featured websites",
    description: "Your featured websites will appear here.",
    actionLabel: "Browse all websites",
  },
  category: {
    icon: FolderOpen,
    title: "Nothing here yet",
    description:
      "Websites in this category will appear here when added to your collection.",
    actionLabel: "View all websites",
  },
};

export default function EmptyState({ type = "search", onAction }) {
  const variant = EMPTY_VARIANTS[type] || EMPTY_VARIANTS.search;
  const Icon = variant.icon;

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)]/50 px-6 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-muted)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <h3 className="mt-4 font-display text-base font-semibold text-[var(--text-primary)]">
        {variant.title}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm text-[var(--text-secondary)]">
        {variant.description}
      </p>

      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-secondary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors whitespace-nowrap"
        >
          {variant.actionLabel}
        </button>
      )}
    </div>
  );
}
