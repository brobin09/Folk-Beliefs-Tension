import React, { useMemo, useState } from 'react';
import { BookmarkItem, PageId } from '../types';
import {
  FACSIMILE_DOSSIERS,
  LEXICON_ENTRIES,
  MONOGRAPH_CITATIONS,
  TIMELINE_NODES,
} from '../data/archivalData';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, targetId?: string) => void;
}

export const ArchivalSearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: {
      id: string;
      kind: string;
      title: string;
      subtitle: string;
      page: PageId;
      targetId?: string;
    }[] = [];

    FACSIMILE_DOSSIERS.forEach((doc) => {
      const hay = `${doc.title} ${doc.paperName} ${doc.excerpt} ${doc.datePage}`.toLowerCase();
      if (!q || hay.includes(q)) {
        items.push({
          id: `fac-${doc.id}`,
          kind: 'Facsimile Dossier',
          title: doc.title,
          subtitle: `${doc.paperName} · ${doc.datePage}`,
          page: 'facsimile',
          targetId: doc.id,
        });
      }
    });

    TIMELINE_NODES.forEach((node) => {
      const hay = `${node.title} ${node.paperLabel} ${node.summary} ${node.year}`.toLowerCase();
      if (!q || hay.includes(q)) {
        items.push({
          id: `tl-${node.id}`,
          kind: `Timeline (${node.year})`,
          title: node.title,
          subtitle: `${node.paperLabel} · ${node.reelRef}`,
          page: 'timeline',
          targetId: node.id,
        });
      }
    });

    LEXICON_ENTRIES.forEach((entry) => {
      const hay = `${entry.title} ${entry.subtitle} ${entry.coTerms}`.toLowerCase();
      if (!q || hay.includes(q)) {
        items.push({
          id: `lex-${entry.id}`,
          kind: 'Lexicon Lemma',
          title: entry.title,
          subtitle: `${entry.domainLabel} · ${entry.frequency} ${entry.frequencyUnit}`,
          page: 'lexicon',
          targetId: entry.id,
        });
      }
    });

    MONOGRAPH_CITATIONS.forEach((cit) => {
      const hay = `${cit.paper} ${cit.finding} ${cit.dateRef} ${cit.domain}`.toLowerCase();
      if (q && hay.includes(q)) {
        items.push({
          id: `cit-${cit.id}`,
          kind: 'Monograph Citation',
          title: cit.finding,
          subtitle: `${cit.paper} · ${cit.dateRef} · ${cit.mark}`,
          page: 'monograph',
          targetId: 'citations',
        });
      }
    });

    return items.slice(0, 14);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface rounded-lg shadow-2xl border border-outline-variant/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Archival Search"
      >
        <div className="flex items-center gap-3 px-4 py-3 bg-surface-container-high border-b border-outline-variant/30">
          <span className="material-symbols-outlined text-primary text-[22px]">search</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across all 101 years: 'Becton', 'Lodestone', 'Alma Clark', 'Savannah', 'Ashanti'..."
            className="flex-1 bg-transparent font-body-prose text-[15px] text-on-surface placeholder:text-secondary focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-on-surface-variant hover:bg-surface-variant"
            aria-label="Close search"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto divide-y divide-outline-variant/25">
          {results.length === 0 ? (
            <div className="p-8 text-center text-secondary font-body-prose text-sm">
              No archival records matched “{query}”. Try searching for “Savannah”, “Ford”, “Becton”,
              “Goofer”, or “Ashanti”.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.page, item.targetId);
                  onClose();
                }}
                className="w-full text-left px-5 py-3.5 hover:bg-surface-container-low transition-colors flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="font-ui-label text-[10px] uppercase tracking-widest text-primary font-bold block">
                    {item.kind}
                  </span>
                  <span className="font-display-serif text-[17px] font-medium text-on-surface block truncate">
                    {item.title}
                  </span>
                  <span className="font-ui-label text-[12px] text-secondary block mt-0.5">
                    {item.subtitle}
                  </span>
                </div>
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-2">
                  arrow_forward
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

interface BookmarksDrawerProps {
  open: boolean;
  onClose: () => void;
  bookmarks: BookmarkItem[];
  onRemoveBookmark: (id: string) => void;
  onNavigate: (page: PageId, targetId?: string) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  open,
  onClose,
  bookmarks,
  onRemoveBookmark,
  onNavigate,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface h-full shadow-2xl flex flex-col border-l border-outline-variant/30"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Saved Ledger Bookmarks"
      >
        <div className="px-5 py-4 bg-surface-container-high border-b border-outline-variant/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">bookmarks</span>
            <span className="font-ui-label text-[12px] uppercase tracking-wider font-bold text-on-surface">
              Saved Ledger Bookmarks ({bookmarks.length})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-surface-variant text-on-surface"
            aria-label="Close bookmarks"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
          {bookmarks.length === 0 ? (
            <div className="bg-surface-container-low p-6 rounded text-center">
              <span className="material-symbols-outlined text-[32px] text-secondary mb-2">
                bookmark_add
              </span>
              <p className="font-body-prose text-sm text-on-surface-variant">
                No archival citations or facsimiles saved yet. Click the bookmark button on any
                facsimile dossier or citation row to store it in your reading ledger.
              </p>
            </div>
          ) : (
            bookmarks.map((bm) => (
              <div
                key={bm.id}
                className="bg-surface-container-low p-4 rounded shadow-xs flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-ui-label text-[10px] uppercase tracking-widest text-primary font-bold block">
                      {bm.subtitle}
                    </span>
                    <h4 className="font-display-serif text-[16px] font-semibold text-on-surface mt-0.5">
                      {bm.title}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(bm.id)}
                    aria-label="Remove bookmark"
                    className="p-1 rounded text-secondary hover:text-error hover:bg-surface-container-high"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(bm.page, bm.targetId);
                    onClose();
                  }}
                  className="self-start font-ui-label text-[11px] uppercase tracking-wider text-primary font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Open in Archive</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

interface CiteModalProps {
  open: boolean;
  onClose: () => void;
}

export const CiteExportModal: React.FC<CiteModalProps> = ({ open, onClose }) => {
  const [format, setFormat] = useState<'chicago' | 'bibtex' | 'ris'>('chicago');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const citationText =
    format === 'chicago'
      ? 'Vance, Marcus, and Elena DuBois-Price. 2024. “Between the Pulpit and the Ledger: Folk Belief, Healing, and Commerce in the Southern Black Press (1880–1977).” The Southern Press Archival Review, Vol. IV, Issue 2. Digital Monograph Series No. 14. https://doi.org/10.1086/spar.1880.1977.'
      : format === 'bibtex'
        ? `@article{vance2024pulpit,\n  author = {Vance, Marcus and DuBois-Price, Elena},\n  title = {Between the Pulpit and the Ledger: Folk Belief, Healing, and Commerce (1880--1977)},\n  journal = {The Southern Press Archival Review},\n  volume = {IV},\n  number = {2},\n  year = {2024},\n  doi = {10.1086/spar.1880.1977}\n}`
        : `TY  - ELEC\nAU  - Vance, Marcus\nAU  - DuBois-Price, Elena\nTI  - Between the Pulpit and the Ledger: Folk Belief, Healing, and Commerce (1880–1977)\nJO  - The Southern Press Archival Review\nVL  - IV\nIS  - 2\nPY  - 2024\nDO  - 10.1086/spar.1880.1977\nER  -`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(citationText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface rounded-lg shadow-2xl border border-outline-variant/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Cite or Export Monograph"
      >
        <div className="px-5 py-4 bg-surface-container-high border-b border-outline-variant/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">format_quote</span>
            <span className="font-ui-label text-[12px] uppercase tracking-wider font-bold text-on-surface">
              Bibliographic Citation &amp; Export
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-surface-variant text-on-surface"
            aria-label="Close citation dialog"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="flex items-center gap-1 bg-surface-container p-1 rounded self-start">
            {(['chicago', 'bibtex', 'ris'] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => {
                  setFormat(fmt);
                  setCopied(false);
                }}
                className={`px-3 py-1 rounded font-ui-label text-[11px] uppercase tracking-wider transition-colors ${
                  format === fmt
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {fmt === 'chicago' ? 'Chicago 17th' : fmt === 'bibtex' ? 'BibTeX' : 'RIS / Zotero'}
              </button>
            ))}
          </div>

          <pre className="bg-surface-container-low p-4 rounded border border-outline-variant/30 font-archival-mono text-[12px] leading-relaxed text-on-surface whitespace-pre-wrap select-all">
            {citationText}
          </pre>

          <div className="flex items-center justify-between">
            <span className="font-ui-label text-[11px] text-secondary">
              ISSN 2471-8890 · CC-BY-NC 4.0
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors font-ui-label text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? 'Copied to Clipboard' : 'Copy Citation'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
