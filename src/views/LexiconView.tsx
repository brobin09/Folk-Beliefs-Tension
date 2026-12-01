import React, { useMemo, useState } from 'react';
import { KWIC_ROWS, LEXICON_ENTRIES } from '../data/archivalData';
import { ArchivalImage } from '../components/ArchivalImage';

interface LexiconViewProps {
  initialLemmaId?: string;
}

const ALPHABET = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'Z',
];

export const LexiconView: React.FC<LexiconViewProps> = ({ initialLemmaId }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<string>('all');
  const [letterFilter, setLetterFilter] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
  const [kwicLemmaFilter, setKwicLemmaFilter] = useState<string>('all');
  const [kwicPage, setKwicPage] = useState(1);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEXICON_ENTRIES.filter((entry) => {
      const matchDomain = domainFilter === 'all' || entry.domain === domainFilter;
      const matchLetter = letterFilter === 'ALL' || entry.letter === letterFilter;
      const matchQuery =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.coTerms.toLowerCase().includes(q) ||
        entry.domainLabel.toLowerCase().includes(q) ||
        JSON.stringify(entry).toLowerCase().includes(q);
      return matchDomain && matchLetter && matchQuery;
    });
  }, [searchQuery, domainFilter, letterFilter]);

  const filteredKwicRows = useMemo(() => {
    if (kwicLemmaFilter === 'all') return KWIC_ROWS;
    return KWIC_ROWS.filter((r) => r.term === kwicLemmaFilter);
  }, [kwicLemmaFilter]);

  const handleJumpToKwic = (lemmaKey: string) => {
    setKwicLemmaFilter(lemmaKey);
    setKwicPage(1);
    const el = document.getElementById('kwicInspector');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Archival Register & Monograph Title Strip */}
      <section className="w-full bg-surface-container-low py-10">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 flex flex-col gap-6">
          {/* Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-on-surface-variant font-ui-label text-[11px]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 bg-primary-container text-on-primary uppercase tracking-widest font-semibold rounded-xs">
                Digital Concordance VI.B
              </span>
              <span className="uppercase tracking-wider text-secondary">
                Series IV: Discourse &amp; Print Culture
              </span>
            </div>
            <div className="flex items-center gap-3 text-secondary">
              <span>Collation Date: Nov 1977 [Rev. 2024]</span>
              <span>·</span>
              <span>TEI Corpus Ref: #US-SE-RELCONJ-1876-1977</span>
            </div>
          </div>

          {/* Main Section Header & Metric Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <span className="font-ui-label text-[12px] text-primary tracking-widest uppercase font-semibold">
                The Controlled Vocabulary of the Supernatural
              </span>
              <h1 className="font-display-serif text-[34px] sm:text-[46px] lg:text-[52px] text-primary leading-tight [text-wrap:balance]">
                Lexicon &amp; Concordance: The Contested Vocabulary of Faith, Conjure, and Commerce
              </h1>
              <p className="font-body-prose text-[18px] text-secondary max-w-3xl pt-1 leading-relaxed">
                A critical semantic taxonomy mapping how language shifted between broadsheet pulpits,
                classified advertisements, courtroom records, and vernacular practitioners across a
                century of Southern journalism.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="bg-surface p-4 rounded border border-outline-variant/25 shadow-xs flex flex-col">
                <span className="font-ui-label text-[10px] text-secondary uppercase tracking-wider">
                  Taxonomic Entries
                </span>
                <span className="font-display-serif text-[36px] text-primary leading-none mt-2 tabular-nums">
                  48
                </span>
                <span className="font-ui-label text-[11px] text-on-surface-variant mt-2">
                  Fully Collated Entries
                </span>
              </div>
              <div className="bg-surface p-4 rounded border border-outline-variant/25 shadow-xs flex flex-col">
                <span className="font-ui-label text-[10px] text-secondary uppercase tracking-wider">
                  KWIC Passages
                </span>
                <span className="font-display-serif text-[36px] text-primary leading-none mt-2 tabular-nums">
                  2,163
                </span>
                <span className="font-ui-label text-[11px] text-on-surface-variant mt-2">
                  Indexed Microfilm Quotes
                </span>
              </div>
              <div className="col-span-2 bg-surface p-4 rounded border border-outline-variant/25 shadow-xs flex items-center justify-between gap-2">
                <div>
                  <span className="font-ui-label text-[10px] text-secondary uppercase tracking-wider block">
                    Periodical Base
                  </span>
                  <span className="font-display-serif text-[20px] font-semibold text-on-surface">
                    4 Broadside Archives
                  </span>
                </div>
                <span className="font-ui-label text-[10px] text-primary uppercase text-right leading-tight font-semibold">
                  Savannah Tribune
                  <br />
                  Atlanta Daily World
                  <br />
                  Richmond Planet
                  <br />
                  Carolina Times
                </span>
              </div>
            </div>
          </div>

          {/* Semantic Lexical Filter Panel */}
          <div className="mt-2 bg-surface p-4 rounded border border-outline-variant/30 shadow-xs flex flex-col gap-4">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="flex-1 relative flex items-center">
                <span className="material-symbols-outlined text-secondary absolute left-2.5 pointer-events-none text-[20px]">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search lemma, keyword, citation text, or biblical cross-reference..."
                  className="w-full pl-9 pr-3 py-2 bg-surface-container-low font-body-prose text-[15px] text-on-surface placeholder:text-secondary rounded border border-outline-variant/30 focus:outline-none focus:bg-surface focus:border-primary transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 text-secondary self-end md:self-auto shrink-0">
                <span className="font-ui-label text-[10px] uppercase tracking-wider">
                  View Mode:
                </span>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1.5 rounded font-ui-label text-[11px] uppercase transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container text-on-surface hover:bg-surface-variant'
                  }`}
                >
                  Detailed Dossiers
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('compact')}
                  className={`px-3 py-1.5 rounded font-ui-label text-[11px] uppercase transition-colors ${
                    viewMode === 'compact'
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container text-on-surface hover:bg-surface-variant'
                  }`}
                >
                  Synoptic Table
                </button>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-outline-variant/25">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-ui-label text-[10px] text-secondary uppercase tracking-wider mr-1">
                  Domains:
                </span>
                {[
                  { key: 'all', label: 'All Domains (48)' },
                  { key: 'botanical', label: 'Botanical & Traditional Healing' },
                  { key: 'orthodox', label: 'Theological & Orthodox' },
                  { key: 'commercial', label: 'Commercial & Mail-Order Occult' },
                  { key: 'judicial', label: 'Judicial & Criminalizing' },
                  { key: 'epistemic', label: 'Epistemological & Reassessment' },
                ].map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => setDomainFilter(d.key)}
                    className={`px-2.5 py-1 rounded font-ui-label text-[11px] uppercase transition-colors ${
                      domainFilter === d.key
                        ? 'bg-primary text-on-primary font-semibold'
                        : 'bg-surface-container text-on-surface hover:bg-surface-variant'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              {/* Interactive A-Z Ribbon */}
              <div className="flex items-center gap-1 overflow-x-auto py-1 text-secondary font-ui-label text-[11px] no-scrollbar">
                <button
                  type="button"
                  onClick={() => setLetterFilter('ALL')}
                  className={`px-1.5 py-0.5 rounded font-semibold ${
                    letterFilter === 'ALL'
                      ? 'bg-primary text-on-primary'
                      : 'hover:text-primary'
                  }`}
                >
                  ALL
                </button>
                {ALPHABET.map((ltr) => {
                  const hasEntry = LEXICON_ENTRIES.some((e) => e.letter === ltr);
                  return (
                    <button
                      key={ltr}
                      type="button"
                      disabled={!hasEntry}
                      onClick={() =>
                        setLetterFilter((prev) => (prev === ltr ? 'ALL' : ltr))
                      }
                      className={`px-1.5 py-0.5 rounded transition-colors ${
                        letterFilter === ltr
                          ? 'bg-primary text-on-primary font-bold'
                          : hasEntry
                            ? 'text-primary font-bold bg-surface-container-high hover:bg-primary-fixed'
                            : 'text-secondary/50 cursor-default'
                      }`}
                    >
                      {ltr}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Scholarly Corpus & KWIC Worktable */}
      <section className="w-full max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 py-10 flex flex-col gap-10">
        {/* Visual Semantic Distribution & Corpus Frequency Chart */}
        <div className="w-full bg-surface-container-low p-6 rounded border border-outline-variant/25 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 gap-3">
            <div>
              <span className="font-ui-label text-[10px] text-secondary uppercase tracking-widest">
                Corpus Distribution Analysis
              </span>
              <h2 className="font-display-serif text-[24px] text-primary font-medium">
                Shift in Frequency by Semantic Domain (1880–1975)
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-ui-label text-[11px] text-secondary">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-primary inline-block" /> Clerical Pulpit Denunciations
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-tertiary-container inline-block" /> Mail-Order Ad Lines
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-secondary inline-block" /> Judicial Mentions
              </span>
            </div>
          </div>

          <div className="w-full h-36 relative mt-2">
            <svg
              className="w-full h-full text-primary"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 1000 130"
            >
              <line
                stroke="currentColor"
                strokeDasharray="4 4"
                strokeOpacity="0.1"
                x1="0"
                x2="1000"
                y1="20"
                y2="20"
              />
              <line
                stroke="currentColor"
                strokeDasharray="4 4"
                strokeOpacity="0.1"
                x1="0"
                x2="1000"
                y1="60"
                y2="60"
              />
              <line
                stroke="currentColor"
                strokeDasharray="4 4"
                strokeOpacity="0.1"
                x1="0"
                x2="1000"
                y1="100"
                y2="100"
              />
              <path
                d="M 0,40 Q 150,15 300,25 T 500,75 T 750,95 T 1000,105"
                fill="none"
                stroke="#480017"
                strokeWidth="2.5"
              />
              <path
                d="M 0,110 Q 180,105 320,65 T 520,18 T 720,40 T 1000,85"
                fill="none"
                stroke="#473104"
                strokeDasharray="6 2"
                strokeWidth="2"
              />
              <path
                d="M 0,120 Q 220,115 420,95 T 620,45 T 820,70 T 1000,98"
                fill="none"
                stroke="#605e5b"
                strokeWidth="1.5"
              />
              <circle cx="280" cy="24" fill="#480017" r="4" />
              <circle cx="520" cy="18" fill="#473104" r="4" />
              <circle cx="620" cy="45" fill="#605e5b" r="4" />
              <circle cx="950" cy="95" fill="#480017" r="4" />
            </svg>
            <div className="flex flex-wrap justify-between gap-2 font-ui-label text-[10px] text-secondary pt-2">
              <span>1880 · Reconstruction Fallout</span>
              <span>1915 · Great Migration Dawn</span>
              <span>1928 · Urban Broadsheet Zenith</span>
              <span>1948 · Fulton Police Court Purges</span>
              <span>1975 · Cultural Pan-African Reclamation</span>
            </div>
          </div>
        </div>

        {/* Lexical Cards OR Synoptic Table */}
        {filteredEntries.length === 0 ? (
          <div className="bg-surface-container-low p-8 rounded border border-outline-variant/30 text-center">
            <p className="font-body-prose text-secondary mb-3">
              No lexicon lemmas matched your active filter criteria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setDomainFilter('all');
                setLetterFilter('ALL');
              }}
              className="px-4 py-1.5 rounded bg-primary text-on-primary font-ui-label text-xs uppercase tracking-wider"
            >
              Reset Concordance Filters
            </button>
          </div>
        ) : viewMode === 'compact' ? (
          <div className="w-full overflow-x-auto bg-surface rounded border border-outline-variant/30 shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-high font-ui-label text-[11px] uppercase tracking-wider text-on-surface">
                <tr>
                  <th className="p-4">Lemma</th>
                  <th className="p-4">Domain</th>
                  <th className="p-4">Lexicon ID</th>
                  <th className="p-4 text-right">Frequency</th>
                  <th className="p-4">Co-Terms / Notes</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/25 font-body-prose text-[14px]">
                {filteredEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 font-display-serif font-semibold text-primary text-[18px]">
                      {entry.title}
                    </td>
                    <td className="p-4 font-ui-label text-[11px] uppercase text-secondary">
                      {entry.domainLabel}
                    </td>
                    <td className="p-4 font-archival-mono text-[12px] text-on-surface-variant">
                      {entry.lexiconId}
                    </td>
                    <td className="p-4 text-right font-archival-mono font-bold text-primary tabular-nums">
                      {entry.frequency} {entry.frequencyUnit}
                    </td>
                    <td className="p-4 text-on-surface-variant text-[13px]">{entry.coTerms}</td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleJumpToKwic(entry.lemmaKey)}
                        className="font-ui-label text-[11px] text-primary font-semibold hover:underline whitespace-nowrap"
                      >
                        KWIC Concordance →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {filteredEntries.map((entry) => {
              const isHighlighted = initialLemmaId === entry.id;
              return (
                <article
                  key={entry.id}
                  id={entry.id}
                  className={`bg-surface rounded border p-6 shadow-sm flex flex-col gap-5 ${
                    isHighlighted ? 'border-primary ring-1 ring-primary/25' : 'border-outline-variant/30'
                  }`}
                >
                  {/* Card Header / Identity Docket */}
                  <div className="flex flex-wrap items-start justify-between gap-4 bg-surface-container-low p-4 rounded border border-outline-variant/20">
                    <div className="flex flex-col">
                      <div className="flex flex-wrap items-center gap-2 font-ui-label text-[10px]">
                        <span className="bg-tertiary-container text-on-tertiary font-bold px-2 py-0.5 uppercase tracking-wider rounded-xs">
                          {entry.domainLabel}
                        </span>
                        <span className="text-secondary">{entry.lexiconId}</span>
                      </div>
                      <h3 className="font-display-serif text-[32px] md:text-[38px] text-primary mt-1 leading-tight">
                        {entry.title}
                      </h3>
                      <span className="font-body-prose text-[14px] text-secondary italic">
                        {entry.subtitle}
                      </span>
                    </div>

                    <div className="flex flex-col items-start sm:items-end sm:text-right">
                      <span className="font-ui-label text-[10px] text-secondary uppercase">
                        Indexed Frequency
                      </span>
                      <span className="font-display-serif text-[28px] text-primary font-bold tabular-nums">
                        {entry.frequency}{' '}
                        <span className="text-[14px] font-normal text-secondary">
                          {entry.frequencyUnit}
                        </span>
                      </span>
                      <span className="font-ui-label text-[11px] text-on-surface-variant">
                        {entry.coTerms}
                      </span>
                    </div>
                  </div>

                  {/* Layout 1: 3-column discourse + optional facsimile inset */}
                  {entry.layout === 'three-col-with-image' && entry.columns && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {entry.columns.map((col, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col bg-surface-container-low p-4 rounded border border-outline-variant/20"
                          >
                            <div className="flex items-center gap-1.5 pb-2">
                              {col.icon && (
                                <span className="material-symbols-outlined text-[18px] text-primary">
                                  {col.icon}
                                </span>
                              )}
                              <span className="font-ui-label text-[11px] text-primary uppercase font-bold tracking-wider">
                                {col.title}
                              </span>
                            </div>
                            <p className="font-body-prose text-[14px] text-on-surface leading-relaxed">
                              {col.body}
                            </p>
                          </div>
                        ))}
                      </div>

                      {entry.facsimileInset && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-surface-container p-4 rounded border border-outline-variant/25">
                          <div className="lg:col-span-4 h-48 overflow-hidden relative rounded bg-surface-dim">
                            <ArchivalImage
                              src={entry.facsimileInset.imageUrl}
                              alt={entry.facsimileInset.imageAlt}
                              className="w-full h-full object-cover grayscale contrast-125"
                              fallbackTitle="Savannah Tribune"
                              fallbackSubtitle="Vol. XIX · Nov 1893"
                            />
                            <span className="absolute bottom-2 left-2 bg-primary/90 text-on-primary font-ui-label text-[10px] px-2 py-0.5 rounded-xs">
                              {entry.facsimileInset.captionBadge}
                            </span>
                          </div>
                          <div className="lg:col-span-8 flex flex-col gap-2">
                            <span className="font-ui-label text-[10px] text-secondary uppercase">
                              {entry.facsimileInset.caseLabel}
                            </span>
                            <blockquote className="font-display-serif text-[20px] text-primary italic leading-relaxed">
                              {entry.facsimileInset.quote}
                            </blockquote>
                            <p className="font-body-prose text-[14px] text-secondary">
                              {entry.facsimileInset.reference}
                            </p>
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => handleJumpToKwic(entry.lemmaKey)}
                                className="text-primary font-ui-label text-[11px] uppercase font-semibold flex items-center gap-1 hover:text-primary-container"
                              >
                                <span className="material-symbols-outlined text-[16px]">
                                  visibility
                                </span>
                                <span>Inspect All 412 Concordance Occurrences Below</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {/* Layout 2 & 3 & 6: Two-column variants */}
                  {(entry.layout === 'two-col-transcript' ||
                    entry.layout === 'two-col-dispute' ||
                    entry.layout === 'two-col-ecclesial') &&
                    entry.columns && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {entry.columns.map((col, idx) => (
                          <div
                            key={idx}
                            className="bg-surface-container-low p-4 rounded border border-outline-variant/20 flex flex-col justify-between gap-3"
                          >
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                  {col.icon && (
                                    <span className="material-symbols-outlined text-[18px] text-primary">
                                      {col.icon}
                                    </span>
                                  )}
                                  <span className="font-ui-label text-[11px] text-primary uppercase font-bold tracking-wider">
                                    {col.title}
                                  </span>
                                </div>
                                {col.badge && (
                                  <span
                                    className={`font-ui-label text-[10px] px-2 py-0.5 rounded-xs ${
                                      col.badgePrimary
                                        ? 'bg-primary-container text-on-primary'
                                        : 'bg-surface text-secondary'
                                    }`}
                                  >
                                    {col.badge}
                                  </span>
                                )}
                              </div>
                              <p className="font-body-prose text-[14px] text-on-surface leading-relaxed">
                                {col.body}
                              </p>
                              {col.quote && (
                                <blockquote className="bg-surface p-3 rounded border border-outline-variant/20 font-body-prose text-[13px] italic text-primary">
                                  {col.quote}
                                </blockquote>
                              )}
                              {col.metaLabel && (
                                <div className="bg-surface p-3 rounded border border-outline-variant/20">
                                  <span className="font-ui-label text-[10px] text-primary uppercase font-bold block mb-0.5">
                                    {col.metaLabel}
                                  </span>
                                  <p className="font-body-prose text-[13px] text-secondary">
                                    {col.metaBody}
                                  </p>
                                </div>
                              )}
                            </div>
                            <div className="flex items-center justify-between pt-1">
                              {col.footer ? (
                                <span className="font-ui-label text-[10px] text-secondary uppercase">
                                  {col.footer}
                                </span>
                              ) : (
                                <span />
                              )}
                              <button
                                type="button"
                                onClick={() => handleJumpToKwic(entry.lemmaKey)}
                                className="font-ui-label text-[10px] uppercase font-bold text-primary hover:underline"
                              >
                                Filter KWIC →
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  {/* Layout 4: Ad Reconstitution */}
                  {entry.layout === 'ad-reconstitution' && entry.adSample && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      <div className="lg:col-span-5 bg-surface-container-low p-4 rounded border border-outline-variant/25 flex flex-col justify-between gap-3">
                        <div>
                          <span className="font-ui-label text-[10px] text-secondary uppercase tracking-widest block mb-2">
                            Facsimile Typography Sample
                          </span>
                          <div className="bg-surface p-4 rounded border border-outline-variant/30 shadow-xs">
                            <span className="font-display-serif text-[20px] font-semibold text-primary block text-center uppercase tracking-wide">
                              {entry.adSample.headline}
                            </span>
                            <span className="font-ui-label text-[11px] text-secondary block text-center italic mt-1">
                              {entry.adSample.subhead}
                            </span>
                            <p className="font-body-prose text-[13px] text-on-surface mt-3 text-justify leading-relaxed">
                              {entry.adSample.body}
                            </p>
                            <div className="mt-3 text-center">
                              <span className="font-ui-label text-[10px] bg-primary-container text-on-primary px-2 py-0.5 uppercase inline-block rounded-xs">
                                {entry.adSample.banner}
                              </span>
                            </div>
                          </div>
                        </div>
                        <p className="font-archival-mono text-[10px] text-secondary">
                          {entry.adSample.coordinate}
                        </p>
                      </div>

                      <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                        <div className="flex flex-col gap-2">
                          <h4 className="font-display-serif text-[20px] font-semibold text-primary">
                            {entry.adSample.essayTitle}
                          </h4>
                          <p className="font-body-prose text-[15px] text-on-surface leading-relaxed">
                            {entry.adSample.essayBody}
                          </p>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          {entry.adSample.metrics.map((m, idx) => (
                            <div
                              key={idx}
                              className="bg-surface-container-low p-3 rounded text-center border border-outline-variant/20"
                            >
                              <span className="font-display-serif text-[32px] text-primary font-bold block leading-none tabular-nums">
                                {m.value}
                              </span>
                              <span className="font-ui-label text-[10px] text-secondary block uppercase mt-1">
                                {m.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Layout 5: Three-Phase Semantic Evolution */}
                  {entry.layout === 'three-phase' && entry.phases && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {entry.phases.map((p, idx) => (
                        <div
                          key={idx}
                          className="bg-surface-container-low p-4 rounded border border-outline-variant/20 flex flex-col justify-between gap-3"
                        >
                          <div>
                            <span
                              className={`font-ui-label text-[10px] px-2 py-0.5 uppercase inline-block rounded-xs font-semibold ${
                                p.badgeTone === 'primary'
                                  ? 'bg-primary text-on-primary'
                                  : p.badgeTone === 'secondary'
                                    ? 'bg-secondary text-on-secondary'
                                    : 'bg-primary-container text-on-primary'
                              }`}
                            >
                              {p.phase}
                            </span>
                            <h4 className="font-display-serif text-[19px] font-semibold text-primary mt-2">
                              {p.title}
                            </h4>
                            <p className="font-body-prose text-[14px] text-on-surface mt-1 leading-relaxed">
                              {p.body}
                            </p>
                          </div>
                          <span className="font-ui-label text-[11px] text-secondary italic">
                            {p.lexicalContext}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Concordance KWIC Inspector */}
        <div
          className="w-full bg-surface-container-low p-6 rounded border border-outline-variant/30 shadow-sm flex flex-col gap-4"
          id="kwicInspector"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-primary text-on-primary font-ui-label text-[10px] uppercase tracking-wider rounded-xs">
                  Live Concordance Engine
                </span>
                <span className="font-ui-label text-[11px] text-secondary">
                  Interactive Text Collation
                </span>
              </div>
              <h2 className="font-display-serif text-[26px] text-primary mt-1 font-medium">
                Key Word in Context (KWIC) Microfilm Cross-Referencer
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-ui-label text-[10px] text-secondary uppercase">
                Active Filter:
              </span>
              <span className="px-3 py-1 bg-surface font-ui-label text-[11px] font-bold text-primary uppercase border border-outline-variant/30 rounded">
                {kwicLemmaFilter === 'all'
                  ? 'All Lemmas (Showing 6 of 2,163)'
                  : `Filtered Lemma: ${kwicLemmaFilter.toUpperCase()}`}
              </span>
              {kwicLemmaFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setKwicLemmaFilter('all')}
                  className="px-2.5 py-1 bg-surface-container-high hover:bg-surface-variant text-on-surface font-ui-label text-[11px] uppercase rounded"
                >
                  Show All
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto bg-surface rounded border border-outline-variant/25">
            <table className="w-full text-left font-body-prose text-[14px]">
              <thead className="bg-surface-container font-ui-label text-[11px] uppercase tracking-wider text-secondary">
                <tr>
                  <th className="py-2.5 px-4">Date &amp; Periodical</th>
                  <th className="py-2.5 px-4 text-right">Left Context (Preceding)</th>
                  <th className="py-2.5 px-2 text-center font-bold text-primary">
                    Matched Keyword
                  </th>
                  <th className="py-2.5 px-4">Right Context (Succeeding)</th>
                  <th className="py-2.5 px-4 text-right">Microfilm Ref</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-on-surface">
                {filteredKwicRows.map((row) => (
                  <tr
                    key={row.microfilmRef}
                    className="hover:bg-surface-container-low transition-colors"
                  >
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-bold text-primary block font-display-serif text-[16px]">
                        {row.datePaper}
                      </span>
                      <span className="text-secondary font-ui-label text-[11px]">
                        {row.pageRef}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-secondary">{row.leftContext}</td>
                    <td className="py-3 px-2 text-center whitespace-nowrap">
                      <span
                        className={`px-2 py-1 font-bold uppercase font-ui-label text-[10px] rounded-xs ${
                          row.primaryVariant
                            ? 'bg-primary text-on-primary'
                            : 'bg-primary-container text-on-primary'
                        }`}
                      >
                        {row.matchedKeyword}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-on-surface">{row.rightContext}</td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <span className="font-archival-mono text-[11px] text-primary font-semibold">
                        {row.microfilmRef}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-secondary font-ui-label text-[11px]">
            <span className="tabular-nums">
              Showing {filteredKwicRows.length} of 2,163 total matched sentences
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={kwicPage <= 1}
                onClick={() => setKwicPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 bg-surface border border-outline-variant/30 rounded text-primary font-bold hover:bg-surface-container disabled:opacity-40"
              >
                Prev Page
              </button>
              <span className="px-2 tabular-nums">Page {kwicPage} of 361</span>
              <button
                type="button"
                onClick={() => setKwicPage((p) => Math.min(361, p + 1))}
                className="px-3 py-1 bg-surface border border-outline-variant/30 rounded text-primary font-bold hover:bg-surface-container"
              >
                Next Page
              </button>
            </div>
          </div>
        </div>

        {/* Editorial Methodology & Lexicographical Protocol Footing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-surface-container-low p-6 rounded border border-outline-variant/25">
          <div className="flex flex-col gap-1.5">
            <span className="font-ui-label text-[11px] text-primary uppercase font-bold tracking-wider">
              Corpus Lemma Standardization
            </span>
            <p className="font-body-prose text-[14px] text-secondary leading-relaxed">
              Lexical spellings were normalized across TEI-P5 standards. Variant spellings (“Goopher,”
              “Gopher,” “Voudou,” “Hoodooism”) are tagged to single unified semantic nodes to reflect
              morphological evolution without erasing dialectal orthography.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-ui-label text-[11px] text-primary uppercase font-bold tracking-wider">
              Sensory Semantics &amp; Context Scoring
            </span>
            <p className="font-body-prose text-[14px] text-secondary leading-relaxed">
              Each citation passage was tagged by two independent humanities coders evaluating
              semantic register: <em>Derogatory/Satirical</em>, <em>Commercial/Transactional</em>,{' '}
              <em>Sacred/Orthodox</em>, or <em>Vernacular Protective</em>.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-ui-label text-[11px] text-primary uppercase font-bold tracking-wider">
              Citation &amp; TEI Export
            </span>
            <p className="font-body-prose text-[14px] text-secondary leading-relaxed">
              Scholars may export the complete 48-entry concordance in TEI-XML or CSV format using
              the monograph persistent identifier:{' '}
              <span className="font-archival-mono text-[12px] text-on-surface">
                doi:10.1086/spar.2024.04.lexicon
              </span>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
