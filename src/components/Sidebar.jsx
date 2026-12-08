import { useEffect } from "react";
import {
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  X,
} from "lucide-react";
import CategoryNavigation from "./CategoryNavigation";

function BrandMark({ collapsed }) {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-secondary)] border border-[var(--border)]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
          <rect x="3" y="3" width="7.5" height="7.5" rx="2" fill="var(--primary)" />
          <rect
            x="13.5"
            y="3"
            width="7.5"
            height="7.5"
            rx="2"
            fill="var(--text-primary)"
            fillOpacity="0.88"
          />
          <rect
            x="3"
            y="13.5"
            width="7.5"
            height="7.5"
            rx="2"
            fill="var(--text-primary)"
            fillOpacity="0.45"
          />
          <rect
            x="13.5"
            y="13.5"
            width="7.5"
            height="7.5"
            rx="2"
            fill="var(--primary)"
            fillOpacity="0.45"
          />
        </svg>
      </span>
      {!collapsed && (
        <span className="font-display text-base font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap truncate">
          My Grid
        </span>
      )}
    </div>
  );
}

export default function Sidebar({
  categories,
  activeView,
  onSelectView,
  categoryCounts,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenSettings,
}) {
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseMobile();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const handleSelectMobileView = (viewId) => {
    onSelectView(viewId);
    onCloseMobile();
  };

  return (
    <>
      {/* Desktop fixed collapsible sidebar */}
      <aside
        aria-label="Sidebar"
        className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 border-r border-[var(--border)] bg-[var(--surface)] transition-[width] duration-200 ease-out ${
          collapsed ? "w-[72px]" : "w-[244px]"
        }`}
      >
        <div
          className={`flex h-16 items-center border-b border-[var(--border)] shrink-0 ${
            collapsed ? "justify-center px-3" : "justify-between px-4"
          }`}
        >
          <button
            type="button"
            onClick={() => onSelectView("all")}
            className="flex items-center rounded-lg text-left focus-visible:outline-offset-4"
            aria-label="My Grid — All Websites"
          >
            <BrandMark collapsed={collapsed} />
          </button>

          {!collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          <CategoryNavigation
            categories={categories}
            activeView={activeView}
            onSelectView={onSelectView}
            categoryCounts={categoryCounts}
            collapsed={collapsed}
          />
        </div>

        <div className="border-t border-[var(--border)] p-3 flex flex-col gap-1 shrink-0">
          {collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="flex w-full items-center justify-center rounded-lg px-2 py-2.5 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Settings"
            title={collapsed ? "Settings" : undefined}
            className={`flex w-full items-center rounded-lg text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap ${
              collapsed ? "justify-center px-2 py-2.5" : "gap-2.5 px-3 py-2"
            }`}
          >
            <Settings
              className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            {!collapsed && <span>Settings</span>}
          </button>
        </div>
      </aside>

      {/* Mobile slide-over navigation drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 flex w-[276px] max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--surface)] shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-4 shrink-0">
              <button
                type="button"
                onClick={() => handleSelectMobileView("all")}
                className="flex items-center text-left"
              >
                <BrandMark collapsed={false} />
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
              <CategoryNavigation
                categories={categories}
                activeView={activeView}
                onSelectView={handleSelectMobileView}
                categoryCounts={categoryCounts}
                collapsed={false}
              />
            </div>

            <div className="border-t border-[var(--border)] p-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onCloseMobile();
                  onOpenSettings();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Settings
                  className="h-4 w-4 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <span>Settings</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
