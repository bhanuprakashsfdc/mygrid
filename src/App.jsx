import { useCallback, useEffect, useRef, useState } from "react";
import { categories, websites } from "./data/data";
import { useWebsiteSearch } from "./hooks/useWebsiteSearch";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import FeaturedSection from "./components/FeaturedSection";
import WebsiteGrid from "./components/WebsiteGrid";
import EmptyState from "./components/EmptyState";
import CommandPalette from "./components/CommandPalette";
import SettingsPanel from "./components/SettingsPanel";
import Footer from "./components/Footer";
import { humanizeCount } from "./utils/websiteUtils";

export default function App() {
  const [activeView, setActiveView] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [density, setDensity] = useState("comfortable");
  const [theme, setTheme] = useState("dark");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showDescriptions, setShowDescriptions] = useState(true);
  const [showCategories, setShowCategories] = useState(true);
  const [showFeaturedStrip, setShowFeaturedStrip] = useState(true);

  const searchInputRef = useRef(null);

  const {
    activeWebsites,
    featuredWebsites,
    contentCategories,
    categoryCounts,
    activeCategory,
    filteredWebsites,
    hasSearchQuery,
    searchAllWebsites,
  } = useWebsiteSearch({
    websites,
    categories,
    activeView,
    searchQuery,
  });

  // Apply Dark / Light / System theme using .dark on <html> (no storage persistence)
  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const isDark =
        theme === "dark" || (theme === "system" && mediaQuery.matches);
      root.classList.toggle("dark", isDark);

      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", isDark ? "#09090B" : "#F8F8FA");
      }
    };

    applyTheme();

    if (theme === "system") {
      mediaQuery.addEventListener("change", applyTheme);
      return () => mediaQuery.removeEventListener("change", applyTheme);
    }
    return undefined;
  }, [theme]);

  // Global keyboard shortcuts: Ctrl/Cmd + K for Command Palette, / for inline search
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSettingsOpen(false);
        setMobileMenuOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (
        event.key === "/" &&
        !paletteOpen &&
        !settingsOpen &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag !== "input" && tag !== "textarea" && tag !== "select") {
          event.preventDefault();
          searchInputRef.current?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paletteOpen, settingsOpen]);

  const handleResetDefaults = useCallback(() => {
    setTheme("dark");
    setDensity("comfortable");
    setViewMode("grid");
    setShowDescriptions(true);
    setShowCategories(true);
    setShowFeaturedStrip(true);
  }, []);

  const handleEmptyAction = useCallback(() => {
    if (hasSearchQuery) {
      setSearchQuery("");
      searchInputRef.current?.focus();
    } else {
      setActiveView("all");
    }
  }, [hasSearchQuery]);

  const emptyStateType = hasSearchQuery
    ? "search"
    : activeView === "featured"
      ? "featured"
      : "category";

  const shouldShowFeaturedShelf =
    activeView === "all" &&
    !hasSearchQuery &&
    showFeaturedStrip &&
    featuredWebsites.length > 0;

  return (
    <div className="app-canvas min-h-screen text-[var(--text-primary)]">
      <Sidebar
        categories={contentCategories}
        activeView={activeView}
        onSelectView={setActiveView}
        categoryCounts={categoryCounts}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <div
        className={`flex min-h-screen flex-col transition-[padding-left] duration-200 ease-out ${
          sidebarCollapsed ? "lg:pl-[72px]" : "lg:pl-[244px]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col">
          <Header
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={() => setSearchQuery("")}
            onOpenPalette={() => setPaletteOpen(true)}
            searchInputRef={searchInputRef}
            totalWebsites={activeWebsites.length}
            totalCategories={contentCategories.length}
            filteredCount={filteredWebsites.length}
            hasSearchQuery={hasSearchQuery}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            theme={theme}
            onChangeTheme={setTheme}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onOpenSettings={() => setSettingsOpen(true)}
          />

          <main className="flex-1 px-4 pb-10 sm:px-6 lg:px-8">
            <div className="mb-6">
              <CategoryFilter
                categories={contentCategories}
                activeView={activeView}
                onSelectView={setActiveView}
                categoryCounts={categoryCounts}
              />
            </div>

            {shouldShowFeaturedShelf && (
              <FeaturedSection
                websites={featuredWebsites}
                viewMode={viewMode}
                density={density}
                showDescriptions={showDescriptions}
                showCategories={showCategories}
                onViewAllFeatured={() => setActiveView("featured")}
              />
            )}

            <section aria-labelledby="directory-heading">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <h2
                    id="directory-heading"
                    className="font-display text-sm font-semibold text-[var(--text-primary)] truncate"
                  >
                    {activeCategory.name}
                  </h2>
                  <span className="text-xs tabular-nums text-[var(--text-muted)] whitespace-nowrap">
                    · {humanizeCount(filteredWebsites.length, "website")}
                  </span>
                </div>

                {hasSearchQuery && activeView !== "all" && (
                  <button
                    type="button"
                    onClick={() => setActiveView("all")}
                    className="text-xs font-medium text-[var(--primary)] hover:underline whitespace-nowrap"
                  >
                    Search across all categories
                  </button>
                )}
              </div>

              {filteredWebsites.length > 0 ? (
                <WebsiteGrid
                  websites={filteredWebsites}
                  viewMode={viewMode}
                  density={density}
                  showDescriptions={showDescriptions}
                  showCategories={showCategories}
                  showDate={activeView === "recent"}
                  featuredHighlight={activeView === "featured"}
                />
              ) : (
                <EmptyState
                  type={emptyStateType}
                  onAction={handleEmptyAction}
                />
              )}
            </section>
          </main>

          <Footer
            totalWebsites={activeWebsites.length}
            onOpenPalette={() => setPaletteOpen(true)}
          />
        </div>
      </div>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        searchAllWebsites={searchAllWebsites}
        initialQuery={searchQuery}
      />

      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        theme={theme}
        onChangeTheme={setTheme}
        density={density}
        onChangeDensity={setDensity}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        showDescriptions={showDescriptions}
        onToggleDescriptions={setShowDescriptions}
        showCategories={showCategories}
        onToggleCategories={setShowCategories}
        showFeaturedStrip={showFeaturedStrip}
        onToggleFeaturedStrip={setShowFeaturedStrip}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
