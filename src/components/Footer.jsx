export default function Footer({ totalWebsites, onOpenPalette }) {
  return (
    <footer className="mt-auto border-t border-[var(--border)] px-4 py-5 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display font-medium text-[var(--text-secondary)]">
            My Grid
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{totalWebsites} active websites</span>
          <span aria-hidden="true">·</span>
          <span>
            Directory source{" "}
            <code className="font-mono text-[11px] text-[var(--text-secondary)]">
              src/data/data.js
            </code>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenPalette}
            className="text-xs text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors whitespace-nowrap"
          >
            Quick Launch (Ctrl/Cmd + K)
          </button>
        </div>
      </div>
    </footer>
  );
}
