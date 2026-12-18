import React, { useId, useRef, useState } from 'react';
import {
  Monitor,
  Smartphone,
  SlidersHorizontal,
  ArrowUpRight,
  Globe,
  RotateCw,
} from 'lucide-react';
import {
  bizzpocketThemes,
  getThemeLiveUrl,
  type BizzPocketTheme,
} from '../../data/bizzpocketThemes';

export interface ThemePreviewShowcaseProps {
  hideHeader?: boolean;
}

export const ThemePreviewShowcase: React.FC<ThemePreviewShowcaseProps> = ({
  hideHeader = false,
}) => {
  const [selectedId, setSelectedId] = useState<string>(bizzpocketThemes[0].id);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [showTokens, setShowTokens] = useState<boolean>(false);
  const [reloadKey, setReloadKey] = useState<number>(0);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const baseId = useId();

  const activeTheme: BizzPocketTheme =
    bizzpocketThemes.find((t) => t.id === selectedId) ?? bizzpocketThemes[0];

  const liveUrl = getThemeLiveUrl(activeTheme.id, false);
  const embedUrl = getThemeLiveUrl(activeTheme.id, true);

  const selectTheme = (id: string, focusTab = false) => {
    setSelectedId(id);
    const tabEl = tabRefs.current[id];
    if (tabEl) {
      tabEl.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
      if (focusTab) tabEl.focus();
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = bizzpocketThemes.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % count;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + count) % count;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = count - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectTheme(bizzpocketThemes[nextIdx].id, true);
    }
  };

  const resolvedColors = activeTheme.tokens.colors;
  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;

  return (
    <div id="themes" className="space-y-5 scroll-mt-24">
      {!hideHeader && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5 text-left">
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
              Live Hosted Previews / {bizzpocketThemes.length} Storefront Themes
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-[65ch]">
              Interactive e-commerce storefront themes hosted on Vercel—switch themes, test desktop/mobile viewports, or open any theme in a new tab.
            </p>
          </div>

          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            <span>Open Fullscreen</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Main Browser-Framed Theme Explorer */}
      <div className="border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-card)] overflow-hidden">
        {/* Single-row scrollable theme tablist */}
        <div
          role="tablist"
          aria-label="BizzPocket storefront themes"
          className="flex items-stretch overflow-x-auto border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 snap-x no-scrollbar"
        >
          {bizzpocketThemes.map((theme, idx) => {
            const isSelected = theme.id === activeTheme.id;
            return (
              <button
                key={theme.id}
                ref={(el) => {
                  tabRefs.current[theme.id] = el;
                }}
                type="button"
                role="tab"
                id={tabId(theme.id)}
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTheme(theme.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative flex-none snap-start flex items-center gap-2 px-3.5 py-2.5 text-xs font-mono whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                  isSelected
                    ? 'border-[var(--accent)] text-[var(--text-primary)] bg-[var(--bg-card)] font-semibold'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: theme.tokens.colors.accent }}
                  aria-hidden="true"
                />
                <span>{theme.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active theme bar + controls */}
        <div
          role="tabpanel"
          id={panelId}
          aria-labelledby={tabId(activeTheme.id)}
          className="p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)] text-left">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  {activeTheme.name}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                  {activeTheme.packageName}
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {activeTheme.verticals.join(' · ')}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{activeTheme.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowTokens((v) => !v)}
                aria-pressed={showTokens}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono rounded border transition-colors cursor-pointer ${
                  showTokens
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]'
                    : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tokens</span>
              </button>

              <div
                className="inline-flex rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] p-0.5"
                role="group"
                aria-label="Preview viewport size"
              >
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  aria-pressed={viewport === 'desktop'}
                  title="Desktop preview"
                  className={`p-1.5 rounded-sm transition-colors cursor-pointer ${
                    viewport === 'desktop'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="sr-only">Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  aria-pressed={viewport === 'mobile'}
                  title="Mobile preview (375px)"
                  className={`p-1.5 rounded-sm transition-colors cursor-pointer ${
                    viewport === 'mobile'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="sr-only">Mobile</span>
                </button>
              </div>

              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded bg-[var(--text-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent)] hover:text-white transition-colors"
              >
                <span>Open Live</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Token Inspector Drawer */}
          {showTokens && (
            <div className="p-3.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-left">
              <div className="space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Color Tokens
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'bg', hex: resolvedColors.background },
                    { label: 'primary', hex: resolvedColors.primary },
                    { label: 'accent', hex: resolvedColors.accent },
                    { label: 'muted', hex: resolvedColors.muted },
                    { label: 'border', hex: resolvedColors.border },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] font-mono text-[11px]"
                    >
                      <span
                        className="w-3 h-3 rounded-sm border border-black/15"
                        style={{ backgroundColor: c.hex }}
                        aria-hidden="true"
                      />
                      <span className="text-[var(--text-muted)]">{c.label}:</span>
                      <span className="text-[var(--text-primary)]">{c.hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Typography
                </div>
                <div className="font-mono text-[11px] text-[var(--text-secondary)] space-y-1">
                  <div>Heading: {activeTheme.tokens.fonts.headingLabel}</div>
                  <div>Body: {activeTheme.tokens.fonts.bodyLabel}</div>
                  <div>Locales: {activeTheme.locales.join(', ')}</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Radius &amp; Budgets
                </div>
                <div className="font-mono text-[11px] text-[var(--text-secondary)] space-y-1">
                  <div>
                    Radius: s={activeTheme.tokens.radius.s} · m={activeTheme.tokens.radius.m} · l={activeTheme.tokens.radius.l}
                  </div>
                  <div>
                    Client: {activeTheme.budgets.clientTotalKb}KB total / {activeTheme.budgets.clientPageKb}KB page
                  </div>
                  <div>
                    CSS: {activeTheme.budgets.cssTotalKb}KB total / {activeTheme.budgets.cssPageKb}KB page
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Live Vercel Iframe Frame */}
          <div className="bg-[var(--bg-surface)]/50 rounded border border-[var(--border-subtle)] p-2 sm:p-4 flex justify-center">
            <div
              className="w-full transition-all duration-300 border border-[var(--border-strong)] rounded-md overflow-hidden bg-[var(--bg-card)] shadow-sm"
              style={{ maxWidth: viewport === 'mobile' ? '375px' : '100%' }}
            >
              {/* Browser Address Strip */}
              <div className="px-3 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Globe className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] truncate"
                  >
                    {liveUrl}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setReloadKey((k) => k + 1)}
                  title="Reload live preview"
                  aria-label="Reload live preview"
                  className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                >
                  <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <iframe
                key={`${activeTheme.id}-${reloadKey}`}
                src={embedUrl}
                title={`${activeTheme.name} — Live Storefront Preview`}
                loading="lazy"
                className="w-full h-[540px] sm:h-[620px] border-0 bg-white block"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
