import { useState } from "react";
import { Command, Search, X } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
  onClear,
  onOpenPalette,
  inputRef,
  resultCount,
  hasQuery,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative w-full">
      <div
        className={`flex items-center gap-2.5 rounded-xl border bg-[var(--surface)] px-3.5 transition-all duration-150 ${
          focused
            ? "border-[var(--primary)] ring-2 ring-[var(--primary-subtle)]"
            : "border-[var(--border)] hover:border-[var(--border-strong)]"
        }`}
      >
        <Search
          className={`h-4 w-4 shrink-0 transition-colors ${
            focused ? "text-[var(--primary)]" : "text-[var(--text-muted)]"
          }`}
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search your websites, tools and resources..."
          aria-label="Search websites"
          className="h-11 w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />

        {hasQuery && (
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline text-xs tabular-nums text-[var(--text-muted)] whitespace-nowrap">
              {resultCount} {resultCount === 1 ? "match" : "matches"}
            </span>
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear search"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onOpenPalette}
          aria-label="Open command palette (Ctrl+K)"
          title="Quick launch (Ctrl+K / Cmd+K)"
          className="hidden sm:inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-secondary)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors shrink-0 whitespace-nowrap"
        >
          <Command className="h-3 w-3" aria-hidden="true" />
          <span>K</span>
        </button>
      </div>
    </div>
  );
}
