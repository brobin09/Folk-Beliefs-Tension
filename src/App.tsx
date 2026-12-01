import { useEffect, useState } from 'react';
import { BookmarkItem, PageId, ReadingFont, ReadingTheme } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import {
  ArchivalSearchModal,
  BookmarksDrawer,
  CiteExportModal,
} from './components/Modals';
import { MonographView } from './views/MonographView';
import { FacsimileExplorerView } from './views/FacsimileExplorerView';
import { TimelineView } from './views/TimelineView';
import { LexiconView } from './views/LexiconView';
import { MethodologyView } from './views/MethodologyView';

const BOOKMARKS_STORAGE_KEY = 'spar_archival_bookmarks_v1';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('monograph');
  const [targetId, setTargetId] = useState<string | undefined>(undefined);
  const [readingFont, setReadingFont] = useState<ReadingFont>('serif');
  const [readingTheme, setReadingTheme] = useState<ReadingTheme>('day');

  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [citeOpen, setCiteOpen] = useState(false);

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [
      {
        id: 'fac-adw-1948-editorial',
        title: '“Mister John Q. Public: What Shall We Do With The Voodoo Doctors and Ads?”',
        subtitle: 'Atlanta Daily World · January 27, 1948',
        page: 'facsimile',
        targetId: 'adw-1948-editorial',
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    const root = document.documentElement;
    if (readingTheme === 'sepia') {
      root.classList.add('theme-sepia');
    } else {
      root.classList.remove('theme-sepia');
    }
    if (readingFont === 'sans') {
      root.classList.add('font-measure-sans');
    } else {
      root.classList.remove('font-measure-sans');
    }
  }, [readingFont, readingTheme]);

  const handleNavigate = (page: PageId, nextTargetId?: string) => {
    setActivePage(page);
    setTargetId(nextTargetId);
    if (nextTargetId && (page === 'monograph' || page === 'lexicon')) {
      window.setTimeout(() => {
        const el = document.getElementById(nextTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleBookmark = (item: BookmarkItem) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.id === item.id);
      if (exists) return prev.filter((b) => b.id !== item.id);
      return [item, ...prev];
    });
  };

  const handleRemoveBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        readingFont={readingFont}
        onChangeFont={setReadingFont}
        readingTheme={readingTheme}
        onChangeTheme={setReadingTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBookmarks={() => setBookmarksOpen(true)}
        onOpenCite={() => setCiteOpen(true)}
        bookmarks={bookmarks}
      />

      <main className="flex-1 w-full pt-20 bg-surface">
        {activePage === 'monograph' && (
          <MonographView
            onNavigate={handleNavigate}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
        {activePage === 'facsimile' && (
          <FacsimileExplorerView
            key={targetId || 'default-fac'}
            initialDocId={targetId}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
        {activePage === 'timeline' && (
          <TimelineView
            key={targetId || 'default-tl'}
            initialNodeId={targetId}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
        {activePage === 'lexicon' && (
          <LexiconView initialLemmaId={targetId} />
        )}
        {activePage === 'methodology' && <MethodologyView />}
      </main>

      <Footer activePage={activePage} onNavigate={handleNavigate} />

      <ArchivalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <BookmarksDrawer
        open={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        bookmarks={bookmarks}
        onRemoveBookmark={handleRemoveBookmark}
        onNavigate={handleNavigate}
      />

      <CiteExportModal open={citeOpen} onClose={() => setCiteOpen(false)} />
    </div>
  );
}
