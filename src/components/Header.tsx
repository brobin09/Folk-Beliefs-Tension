import React, { useEffect, useState } from 'react';
import { BookmarkItem, PageId, ReadingFont, ReadingTheme } from '../types';
import { AUTHOR_AVATAR_URL } from '../data/archivalData';
import { ArchivalImage } from './ArchivalImage';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, targetId?: string) => void;
  readingFont: ReadingFont;
  onChangeFont: (font: ReadingFont) => void;
  readingTheme: ReadingTheme;
  onChangeTheme: (theme: ReadingTheme) => void;
  onOpenSearch: () => void;
  onOpenBookmarks: () => void;
  onOpenCite: () => void;
  bookmarks: BookmarkItem[];
}

const NAV_ITEMS: { id: PageId; label: string; shortLabel: string }[] = [
  { id: 'monograph', label: 'The Monograph Essay', shortLabel: 'The Essay' },
  { id: 'facsimile', label: 'Facsimile & Microfilm Explorer', shortLabel: 'Facsimile Explorer' },
  { id: 'timeline', label: 'Interactive Timeline (1876–1977)', shortLabel: 'Timeline (1876–1977)' },
  { id: 'lexicon', label: 'Lexicon & Semantic Concordance', shortLabel: 'Lexicon & Concordance' },
  { id: 'methodology', label: 'Editorial Board & Methodology', shortLabel: 'Methodology' },
];

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  readingFont,
  onChangeFont,
  readingTheme,
  onChangeTheme,
  onOpenSearch,
  onOpenBookmarks,
  onOpenCite,
  bookmarks,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));
      setScrollProgress(pct);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [activePage]);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.05)] border-b border-outline-variant/25 no-print">
      <div className="h-20 max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('monograph')}
          className="flex items-center gap-3 text-left shrink-0 group focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <span className="material-symbols-outlined text-primary text-[26px] hidden sm:inline">
            menu_book
          </span>
          <div className="flex flex-col">
            <span className="font-display-serif text-[18px] xl:text-[20px] font-semibold text-primary tracking-tight leading-tight whitespace-nowrap group-hover:text-primary-container transition-colors">
              The Southern Press Archival Review
            </span>
            <span className="font-ui-label text-[10px] text-on-surface-variant uppercase tracking-[0.12em] whitespace-nowrap">
              Vol. IV, Issue 2 · Digital Monograph Series
            </span>
          </div>
        </button>

        {/* Zone 2: Primary Navigation (5 views) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`px-2.5 py-1.5 rounded font-ui-label text-[11px] uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-primary-container text-on-primary font-semibold shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Reading Controls, Utilities & Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Font Measure Toggle */}
          <div
            className="hidden md:flex items-center bg-surface-container-high rounded p-0.5"
            role="group"
            aria-label="Reading typeface"
          >
            <button
              type="button"
              onClick={() => onChangeFont('serif')}
              title="Serif Reading Measure (Literata)"
              className={`px-2 py-1 rounded font-ui-label text-[10px] uppercase tracking-wider transition-colors whitespace-nowrap ${
                readingFont === 'serif'
                  ? 'bg-surface text-on-surface font-semibold shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Serif
            </button>
            <button
              type="button"
              onClick={() => onChangeFont('sans')}
              title="Sans-Serif Reading Measure (DM Sans)"
              className={`px-2 py-1 rounded font-ui-label text-[10px] uppercase tracking-wider transition-colors whitespace-nowrap ${
                readingFont === 'sans'
                  ? 'bg-surface text-on-surface font-semibold shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Sans
            </button>
          </div>

          {/* Day / Sepia Theme Toggle */}
          <div
            className="hidden md:flex items-center bg-surface-container-high rounded p-0.5"
            role="group"
            aria-label="Reading theme"
          >
            <button
              type="button"
              onClick={() => onChangeTheme('day')}
              title="Day Archival Paper"
              className={`px-2 py-1 rounded font-ui-label text-[10px] uppercase tracking-wider transition-colors whitespace-nowrap ${
                readingTheme === 'day'
                  ? 'bg-surface text-on-surface font-semibold shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Day
            </button>
            <button
              type="button"
              onClick={() => onChangeTheme('sepia')}
              title="Sepia Monograph Tint"
              className={`px-2 py-1 rounded font-ui-label text-[10px] uppercase tracking-wider transition-colors whitespace-nowrap ${
                readingTheme === 'sepia'
                  ? 'bg-surface text-on-surface font-semibold shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Sepia
            </button>
          </div>

          {/* Search Archives */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Archives"
            title="Archival Search & Citation Finder"
            className="p-2 rounded text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>

          {/* Saved Ledger Bookmarks */}
          <button
            type="button"
            onClick={onOpenBookmarks}
            aria-label="Saved Ledger Bookmarks"
            title="Saved Ledger Bookmarks"
            className="relative p-2 rounded text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">bookmarks</span>
            {bookmarks.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary font-ui-label text-[10px] font-bold flex items-center justify-center tabular-nums">
                {bookmarks.length}
              </span>
            )}
          </button>

          {/* Primary Action: Cite / Export */}
          <button
            type="button"
            onClick={onOpenCite}
            className="hidden sm:flex items-center gap-1.5 bg-primary text-on-primary hover:bg-primary-container transition-colors px-3 py-1.5 rounded shadow-xs whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">format_quote</span>
            <span className="font-ui-label text-[11px] uppercase tracking-wider font-semibold">
              Cite / Export
            </span>
          </button>

          {/* Author / Editor Seal Avatar */}
          <div className="hidden sm:block w-8 h-8 rounded-full overflow-hidden border border-outline-variant/50 shrink-0">
            <ArchivalImage
              src={AUTHOR_AVATAR_URL}
              alt="Dr. Marcus Vance"
              className="w-full h-full object-cover"
              fallbackTitle="MV"
              fallbackSubtitle=""
            />
          </div>

          {/* Mobile/Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="xl:hidden p-2 rounded text-on-surface hover:bg-surface-container transition-colors flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Responsive Mobile/Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-low border-t border-outline-variant/30 px-5 py-4 shadow-md">
          <div className="flex flex-col gap-1.5 max-w-[1360px] mx-auto">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded font-ui-label text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-2 border-t border-outline-variant/30 md:hidden">
              <div className="flex items-center gap-1 bg-surface-container-high rounded p-0.5">
                <button
                  type="button"
                  onClick={() => onChangeFont('serif')}
                  className={`px-2.5 py-1 rounded font-ui-label text-[11px] uppercase ${
                    readingFont === 'serif' ? 'bg-surface font-semibold' : 'text-on-surface-variant'
                  }`}
                >
                  Serif
                </button>
                <button
                  type="button"
                  onClick={() => onChangeFont('sans')}
                  className={`px-2.5 py-1 rounded font-ui-label text-[11px] uppercase ${
                    readingFont === 'sans' ? 'bg-surface font-semibold' : 'text-on-surface-variant'
                  }`}
                >
                  Sans
                </button>
              </div>
              <div className="flex items-center gap-1 bg-surface-container-high rounded p-0.5">
                <button
                  type="button"
                  onClick={() => onChangeTheme('day')}
                  className={`px-2.5 py-1 rounded font-ui-label text-[11px] uppercase ${
                    readingTheme === 'day' ? 'bg-surface font-semibold' : 'text-on-surface-variant'
                  }`}
                >
                  Day
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTheme('sepia')}
                  className={`px-2.5 py-1 rounded font-ui-label text-[11px] uppercase ${
                    readingTheme === 'sepia' ? 'bg-surface font-semibold' : 'text-on-surface-variant'
                  }`}
                >
                  Sepia
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCite();
                }}
                className="px-3 py-1.5 rounded bg-primary text-on-primary font-ui-label text-[11px] uppercase font-semibold"
              >
                Cite / Export
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Folio Reading Progress Bar */}
      <div className="w-full h-[2px] bg-surface-container-high">
        <div
          className="h-full bg-primary-container transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
};
