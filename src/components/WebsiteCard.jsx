import { memo, useEffect, useState } from "react";
import { ArrowUpRight, Globe, Star } from "lucide-react";
import { getDisplayHostname, getFaviconUrl } from "../utils/favicon";
import { humanizeDate } from "../utils/websiteUtils";

export function SiteFavicon({ website, size = "md" }) {
  const iconUrl = getFaviconUrl(website);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [iconUrl]);

  const boxSizes = {
    sm: "h-8 w-8 rounded-lg",
    md: "h-9 w-9 rounded-lg",
    lg: "h-11 w-11 rounded-xl",
  };

  const imgSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  const showImage = Boolean(iconUrl) && !failed;

  return (
    <span
      className={`flex shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--surface-secondary)] transition-transform duration-150 ease-out group-hover:scale-105 ${
        boxSizes[size] || boxSizes.md
      }`}
    >
      {showImage ? (
        <img
          src={iconUrl}
          alt={`${website.name} icon`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`${imgSizes[size] || imgSizes.md} rounded-xs object-contain`}
        />
      ) : (
        <Globe
          className={`${imgSizes[size] || imgSizes.md} text-[var(--text-muted)]`}
          aria-hidden="true"
        />
      )}
    </span>
  );
}

const GRID_DENSITY = {
  compact: {
    card: "p-3 rounded-xl gap-2.5",
    iconSize: "sm",
    title: "text-[13px]",
    desc: "text-xs line-clamp-1",
    meta: "text-[11px]",
  },
  comfortable: {
    card: "p-4 rounded-xl gap-3",
    iconSize: "md",
    title: "text-sm",
    desc: "text-xs leading-relaxed line-clamp-2",
    meta: "text-[11px]",
  },
  spacious: {
    card: "p-5 rounded-2xl gap-4",
    iconSize: "lg",
    title: "text-[15px]",
    desc: "text-[13px] leading-relaxed line-clamp-2",
    meta: "text-xs",
  },
};

const LIST_DENSITY = {
  compact: {
    row: "px-3 py-2 rounded-lg gap-3",
    iconSize: "sm",
  },
  comfortable: {
    row: "px-4 py-3 rounded-xl gap-3.5",
    iconSize: "md",
  },
  spacious: {
    row: "px-5 py-4 rounded-xl gap-4",
    iconSize: "md",
  },
};

const WebsiteCard = memo(function WebsiteCard({
  website,
  viewMode = "grid",
  density = "comfortable",
  showDescriptions = true,
  showCategories = true,
  showDate = false,
  featuredHighlight = false,
}) {
  const hostname = getDisplayHostname(website.url);
  const formattedDate = showDate ? humanizeDate(website.dateAdded) : null;

  if (viewMode === "list") {
    const style = LIST_DENSITY[density] || LIST_DENSITY.comfortable;

    return (
      <a
        href={website.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${website.name} (${hostname}) in a new tab`}
        className={`website-card group flex w-full items-center justify-between ${style.row} ${
          featuredHighlight && website.featured ? "website-card-featured" : ""
        }`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3.5">
          <SiteFavicon website={website} size={style.iconSize} />

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                {website.name}
              </span>
              {website.featured && (
                <Star
                  className="h-3.5 w-3.5 shrink-0 fill-[var(--star)] text-[var(--star)]"
                  aria-label="Featured website"
                />
              )}
              <span className="hidden md:inline truncate font-mono text-[11px] text-[var(--text-muted)]">
                {hostname}
              </span>
            </div>

            {showDescriptions && website.description && (
              <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                {website.description}
              </p>
            )}
          </div>
        </div>

        <div className="ml-4 flex items-center gap-3 shrink-0">
          {(showCategories || formattedDate) && (
            <div className="hidden sm:flex items-center gap-2 text-xs text-[var(--text-muted)] whitespace-nowrap">
              {showCategories && <span>{website.category}</span>}
              {showCategories && formattedDate && (
                <span aria-hidden="true">·</span>
              )}
              {formattedDate && (
                <span className="tabular-nums">{formattedDate}</span>
              )}
            </div>
          )}

          <ArrowUpRight
            className="h-4 w-4 text-[var(--text-muted)] opacity-60 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--primary)] group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
      </a>
    );
  }

  const style = GRID_DENSITY[density] || GRID_DENSITY.comfortable;

  return (
    <a
      href={website.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${website.name} (${hostname}) in a new tab`}
      className={`website-card group flex h-full flex-col justify-between ${style.card} ${
        featuredHighlight && website.featured ? "website-card-featured" : ""
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <SiteFavicon website={website} size={style.iconSize} />

          <div className="flex items-center gap-1.5 shrink-0">
            {website.featured && (
              <Star
                className="h-3.5 w-3.5 fill-[var(--star)] text-[var(--star)]"
                aria-label="Featured website"
              />
            )}
            <ArrowUpRight
              className="h-4 w-4 text-[var(--text-muted)] opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--primary)] group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden="true"
            />
          </div>
        </div>

        <h3
          className={`mt-3 truncate font-display font-semibold text-[var(--text-primary)] ${style.title}`}
        >
          {website.name}
        </h3>

        {showDescriptions && website.description && (
          <p className={`mt-1 text-[var(--text-secondary)] ${style.desc}`}>
            {website.description}
          </p>
        )}
      </div>

      {(showCategories || formattedDate) && (
        <div
          className={`mt-3 flex items-center gap-1.5 truncate text-[var(--text-muted)] ${style.meta}`}
        >
          {showCategories && <span className="truncate">{website.category}</span>}
          {showCategories && formattedDate && <span aria-hidden="true">·</span>}
          {formattedDate && (
            <span className="shrink-0 tabular-nums">{formattedDate}</span>
          )}
        </div>
      )}
    </a>
  );
});

export default WebsiteCard;
