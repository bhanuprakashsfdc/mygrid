/**
 * Pure utilities for filtering, sorting, and humanizing My Grid website records.
 */

export function getActiveWebsites(websites = []) {
  return websites.filter(
    (site) => site && site.status === "active" && Boolean(site.url) && Boolean(site.name)
  );
}

export function getFeaturedWebsites(activeWebsites = []) {
  return activeWebsites.filter((site) => site.featured === true);
}

export function parseDateTimestamp(dateValue) {
  if (!dateValue) {
    return null;
  }
  const timestamp = Date.parse(dateValue);
  return Number.isNaN(timestamp) ? null : timestamp;
}

export function getRecentlyAddedWebsites(activeWebsites = [], limit = 10) {
  return [...activeWebsites]
    .sort((a, b) => {
      const timeA = parseDateTimestamp(a.dateAdded);
      const timeB = parseDateTimestamp(b.dateAdded);

      if (timeA !== null && timeB !== null && timeA !== timeB) {
        return timeB - timeA;
      }
      if (timeA !== null && timeB === null) {
        return -1;
      }
      if (timeA === null && timeB !== null) {
        return 1;
      }
      return (Number(b.id) || 0) - (Number(a.id) || 0);
    })
    .slice(0, limit);
}

export function normalizeCategoryKey(value) {
  return String(value || "").trim().toLowerCase();
}

export function getCategoryCounts(activeWebsites = [], categories = []) {
  const counts = {
    all: activeWebsites.length,
    featured: 0,
    recent: Math.min(activeWebsites.length, 10),
  };

  const byName = new Map();

  for (const site of activeWebsites) {
    if (site.featured === true) {
      counts.featured += 1;
    }
    const key = normalizeCategoryKey(site.category);
    byName.set(key, (byName.get(key) || 0) + 1);
  }

  for (const cat of categories) {
    if (cat.id === "all" || cat.id === "featured") {
      continue;
    }
    counts[cat.id] = byName.get(normalizeCategoryKey(cat.name)) || 0;
  }

  return counts;
}

export function buildSearchCorpus(website) {
  const parts = [
    website.name || "",
    website.url || "",
    website.description || "",
    website.category || "",
    Array.isArray(website.tags) ? website.tags.join(" ") : "",
  ];
  return parts.join(" ").toLowerCase();
}

export function tokenizeQuery(query) {
  const cleaned = String(query || "").trim().toLowerCase();
  if (!cleaned) {
    return [];
  }
  return cleaned.split(/\s+/).filter(Boolean);
}

export function getTimeGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) {
    return "Good morning.";
  }
  if (hour < 18) {
    return "Good afternoon.";
  }
  return "Good evening.";
}

export function humanizeCount(count, singular, plural) {
  const safeCount = Number(count) || 0;
  return `${safeCount} ${safeCount === 1 ? singular : plural || `${singular}s`}`;
}

export function humanizeDate(dateString) {
  const ts = parseDateTimestamp(dateString);
  if (ts === null) {
    return null;
  }
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(ts));
  } catch {
    return dateString;
  }
}

export function getContentCategories(categories = []) {
  return categories.filter((cat) => cat.id !== "all" && cat.id !== "featured");
}
