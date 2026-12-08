import { useMemo } from "react";
import {
  buildSearchCorpus,
  getActiveWebsites,
  getCategoryCounts,
  getContentCategories,
  getFeaturedWebsites,
  getRecentlyAddedWebsites,
  normalizeCategoryKey,
  tokenizeQuery,
} from "../utils/websiteUtils";

/**
 * High-performance client-side filtering & search hook.
 * Pre-indexes active websites once so filtering 500–1000+ sites stays instantaneous.
 */
export function useWebsiteSearch({
  websites,
  categories,
  activeView,
  searchQuery,
}) {
  const activeWebsites = useMemo(
    () => getActiveWebsites(websites),
    [websites]
  );

  const searchIndex = useMemo(() => {
    const map = new Map();
    for (const site of activeWebsites) {
      map.set(site.id, buildSearchCorpus(site));
    }
    return map;
  }, [activeWebsites]);

  const featuredWebsites = useMemo(
    () => getFeaturedWebsites(activeWebsites),
    [activeWebsites]
  );

  const recentlyAddedWebsites = useMemo(
    () => getRecentlyAddedWebsites(activeWebsites, 10),
    [activeWebsites]
  );

  const contentCategories = useMemo(
    () => getContentCategories(categories),
    [categories]
  );

  const categoryCounts = useMemo(
    () => getCategoryCounts(activeWebsites, categories),
    [activeWebsites, categories]
  );

  const activeCategory = useMemo(() => {
    if (activeView === "recent") {
      return { id: "recent", name: "Recently Added", icon: "clock" };
    }
    return (
      categories.find((cat) => cat.id === activeView) || {
        id: "all",
        name: "All Websites",
        icon: "layout-grid",
      }
    );
  }, [categories, activeView]);

  const tokens = useMemo(() => tokenizeQuery(searchQuery), [searchQuery]);
  const hasSearchQuery = tokens.length > 0;

  const baseList = useMemo(() => {
    if (activeView === "all") {
      return activeWebsites;
    }
    if (activeView === "featured") {
      return featuredWebsites;
    }
    if (activeView === "recent") {
      return recentlyAddedWebsites;
    }

    const targetName = normalizeCategoryKey(activeCategory.name);
    return activeWebsites.filter(
      (site) => normalizeCategoryKey(site.category) === targetName
    );
  }, [
    activeView,
    activeWebsites,
    featuredWebsites,
    recentlyAddedWebsites,
    activeCategory,
  ]);

  const filteredWebsites = useMemo(() => {
    if (!hasSearchQuery) {
      return baseList;
    }
    return baseList.filter((site) => {
      const corpus = searchIndex.get(site.id) || "";
      return tokens.every((token) => corpus.includes(token));
    });
  }, [baseList, hasSearchQuery, searchIndex, tokens]);

  const searchAllWebsites = useMemo(() => {
    return (rawQuery) => {
      const queryTokens = tokenizeQuery(rawQuery);
      if (queryTokens.length === 0) {
        return activeWebsites;
      }
      return activeWebsites.filter((site) => {
        const corpus = searchIndex.get(site.id) || "";
        return queryTokens.every((token) => corpus.includes(token));
      });
    };
  }, [activeWebsites, searchIndex]);

  return {
    activeWebsites,
    featuredWebsites,
    recentlyAddedWebsites,
    contentCategories,
    categoryCounts,
    activeCategory,
    filteredWebsites,
    hasSearchQuery,
    searchAllWebsites,
  };
}
