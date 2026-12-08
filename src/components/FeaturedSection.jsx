import { ArrowRight, Star } from "lucide-react";
import WebsiteGrid from "./WebsiteGrid";

export default function FeaturedSection({
  websites,
  viewMode,
  density,
  showDescriptions,
  showCategories,
  onViewAllFeatured,
}) {
  if (!websites || websites.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="featured-heading" className="mb-8">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <Star
            className="h-4 w-4 shrink-0 fill-[var(--star)] text-[var(--star)]"
            aria-hidden="true"
          />
          <h2
            id="featured-heading"
            className="font-display text-sm font-semibold text-[var(--text-primary)]"
          >
            Featured
          </h2>
          <span className="text-xs tabular-nums text-[var(--text-muted)]">
            · {websites.length}
          </span>
        </div>

        {onViewAllFeatured && (
          <button
            type="button"
            onClick={onViewAllFeatured}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Focus featured</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <WebsiteGrid
        websites={websites}
        viewMode={viewMode}
        density={density}
        showDescriptions={showDescriptions}
        showCategories={showCategories}
        featuredHighlight
      />
    </section>
  );
}
