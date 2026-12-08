import { useEffect } from "react";
import { LayoutGrid, List, Monitor, Moon, RotateCcw, Sun, X } from "lucide-react";

const THEMES = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
  { id: "system", label: "System", icon: Monitor },
];

const DENSITIES = [
  { id: "compact", label: "Compact" },
  { id: "comfortable", label: "Comfortable" },
  { id: "spacious", label: "Spacious" },
];

function SettingToggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-[var(--text-primary)]">{label}</p>
        {description && (
          <p className="text-xs text-[var(--text-muted)]">{description}</p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors ${
          checked
            ? "border-[var(--primary)] bg-[var(--primary)]"
            : "border-[var(--border-strong)] bg-[var(--surface-secondary)]"
        }`}
      >
        <span className="sr-only">{label}</span>
        <span
          className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
            checked ? "translate-x-5" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPanel({
  isOpen,
  onClose,
  theme,
  onChangeTheme,
  density,
  onChangeDensity,
  viewMode,
  onChangeViewMode,
  showDescriptions,
  onToggleDescriptions,
  showCategories,
  onToggleCategories,
  showFeaturedStrip,
  onToggleFeaturedStrip,
  onResetDefaults,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Display settings"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-sm flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-2xl">
        <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-5 shrink-0">
          <div>
            <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
              Settings
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Session display preferences
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Theme */}
          <div>
            <h3 className="text-xs font-medium text-[var(--text-muted)] mb-2.5">
              Appearance
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {THEMES.map((item) => {
                const Icon = item.icon;
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeTheme(item.id)}
                    aria-pressed={active}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "border-[var(--primary-border)] bg-[var(--primary-subtle)] text-[var(--text-primary)]"
                        : "border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* View Mode */}
          <div>
            <h3 className="text-xs font-medium text-[var(--text-muted)] mb-2.5">
              Layout View
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  viewMode === "grid"
                    ? "border-[var(--primary-border)] bg-[var(--primary-subtle)] text-[var(--text-primary)]"
                    : "border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grid view</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode("list")}
                aria-pressed={viewMode === "list"}
                className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  viewMode === "list"
                    ? "border-[var(--primary-border)] bg-[var(--primary-subtle)] text-[var(--text-primary)]"
                    : "border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>List view</span>
              </button>
            </div>
          </div>

          {/* Grid Density */}
          <div>
            <h3 className="text-xs font-medium text-[var(--text-muted)] mb-2.5">
              Grid Density
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {DENSITIES.map((item) => {
                const active = density === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeDensity(item.id)}
                    aria-pressed={active}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "border-[var(--primary-border)] bg-[var(--primary-subtle)] text-[var(--text-primary)]"
                        : "border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card Details */}
          <div className="border-t border-[var(--border)] pt-4">
            <h3 className="text-xs font-medium text-[var(--text-muted)] mb-1">
              Card Display
            </h3>
            <SettingToggle
              label="Show descriptions"
              description="Display short site summaries on cards"
              checked={showDescriptions}
              onChange={onToggleDescriptions}
            />
            <SettingToggle
              label="Show category labels"
              description="Display category name along card footer"
              checked={showCategories}
              onChange={onToggleCategories}
            />
            <SettingToggle
              label="Show Featured shelf"
              description="Highlight featured sites above All Websites"
              checked={showFeaturedStrip}
              onChange={onToggleFeaturedStrip}
            />
          </div>
        </div>

        <div className="border-t border-[var(--border)] px-5 py-4 space-y-3 shrink-0">
          <button
            type="button"
            onClick={onResetDefaults}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset session defaults</span>
          </button>
          <p className="text-center text-[11px] text-[var(--text-muted)]">
            Settings are temporary and reset when you reload the page.
          </p>
        </div>
      </div>
    </div>
  );
}
