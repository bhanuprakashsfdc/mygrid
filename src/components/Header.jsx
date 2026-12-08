import { Menu, Monitor, Moon, Settings, Sun } from "lucide-react";
import SearchBar from "./SearchBar";
import ViewToggle from "./ViewToggle";
import { getTimeGreeting, humanizeCount } from "../utils/websiteUtils";

const THEME_OPTIONS = [
  { id: "dark", label: "Dark theme", icon: Moon },
  { id: "light", label: "Light theme", icon: Sun },
  { id: "system", label: "System theme", icon: Monitor },
];

export default function Header({
  searchQuery,
  onSearchChange,
  onClearSearch,
  onOpenPalette,
  searchInputRef,
  totalWebsites,
  totalCategories,
  filteredCount,
  hasSearchQuery,
  viewMode,
  onChangeViewMode,
  theme,
  onChangeTheme,
  onOpenMobileMenu,
  onOpenSettings,
}) {
  const greeting = getTimeGreeting();

  return (
    <header className="w-full">
      {/* Compact mobile top bar */}
      <div className="flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/90 px-4 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors shrink-0"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="font-display text-base font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
            My Grid
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              onChangeTheme(
                theme === "dark" ? "light" : theme === "light" ? "system" : "dark"
              )
            }
            aria-label={`Switch theme (current: ${theme})`}
            title={`Theme: ${theme}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
          >
            {theme === "light" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : theme === "system" ? (
              <Monitor className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open settings"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main welcome & toolbar region — compact so the website grid leads above the fold */}
      <div className="px-4 pt-5 pb-4 sm:px-6 lg:px-8 lg:pt-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-[1.75rem] [text-wrap:balance]">
              {greeting}
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Your internet, organized.{" "}
              <span className="text-[var(--text-muted)]">
                Everything you need, just a click away.
              </span>
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] tabular-nums">
              <span>{humanizeCount(totalWebsites, "website")}</span>
              <span aria-hidden="true">·</span>
              <span>{humanizeCount(totalCategories, "category", "categories")}</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Theme mode"
              className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] p-0.5"
            >
              {THEME_OPTIONS.map((option) => {
                const Icon = option.icon;
                const active = theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onChangeTheme(option.id)}
                    aria-pressed={active}
                    aria-label={option.label}
                    title={option.label}
                    className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                      active
                        ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-xs"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <ViewToggle
              viewMode={viewMode}
              onChangeViewMode={onChangeViewMode}
            />
          </div>
        </div>

        {/* Search row + mobile view toggle */}
        <div className="mt-4 flex items-center gap-2.5">
          <div className="flex-1 min-w-0">
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              onClear={onClearSearch}
              onOpenPalette={onOpenPalette}
              inputRef={searchInputRef}
              resultCount={filteredCount}
              hasQuery={hasSearchQuery}
            />
          </div>
          <div className="lg:hidden shrink-0">
            <ViewToggle
              viewMode={viewMode}
              onChangeViewMode={onChangeViewMode}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
