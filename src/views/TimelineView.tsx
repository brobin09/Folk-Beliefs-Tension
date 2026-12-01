import React, { useMemo, useState } from 'react';
import { REPOSITORY_MAP_URL, TIMELINE_NODES } from '../data/archivalData';
import { BookmarkItem, TimelineNodeItem } from '../types';
import { ArchivalImage } from '../components/ArchivalImage';

interface TimelineViewProps {
  initialNodeId?: string;
  bookmarks: BookmarkItem[];
  onToggleBookmark: (item: BookmarkItem) => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  initialNodeId,
  bookmarks,
  onToggleBookmark,
}) => {
  const [eraFilter, setEraFilter] = useState<string>('all');
  const [paperFilter, setPaperFilter] = useState<string>('all');
  const [themeFilter, setThemeFilter] = useState<string>('all');
  const [onlyImages, setOnlyImages] = useState(false);
  const [onlyOcr, setOnlyOcr] = useState(false);
  const [drawerNodeId, setDrawerNodeId] = useState<string | null>(
    initialNodeId && TIMELINE_NODES.some((n) => n.id === initialNodeId) ? initialNodeId : null
  );
  const [bibtexCopied, setBibtexCopied] = useState(false);

  const filteredNodes = useMemo(() => {
    return TIMELINE_NODES.filter((node) => {
      const matchEra = eraFilter === 'all' || node.era === eraFilter;
      const matchPaper = paperFilter === 'all' || node.paper === paperFilter;
      const matchTheme = themeFilter === 'all' || node.theme === themeFilter;
      const matchImg = !onlyImages || node.hasImage;
      const matchOcr = !onlyOcr || node.hasOcr;
      return matchEra && matchPaper && matchTheme && matchImg && matchOcr;
    });
  }, [eraFilter, paperFilter, themeFilter, onlyImages, onlyOcr]);

  const activeDrawerNode: TimelineNodeItem | null = useMemo(() => {
    if (!drawerNodeId) return null;
    return TIMELINE_NODES.find((n) => n.id === drawerNodeId) ?? null;
  }, [drawerNodeId]);

  const handleExportBibtex = () => {
    const bib = `@article{spar2024chronology,\n  title = {Chronology of Contradiction: 101 Years Across the Southern Black Press (1876--1977)},\n  journal = {The Southern Press Archival Review},\n  series = {Digital Monograph Series IV},\n  year = {2024},\n  doi = {10.1086/spar.2024.04}\n}`;
    navigator.clipboard?.writeText(bib);
    setBibtexCopied(true);
    window.setTimeout(() => setBibtexCopied(false), 2000);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Breadcrumb & Archival Monograph Header Section */}
      <section className="w-full bg-surface-container-low pb-8">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 pt-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-1.5 font-ui-label text-[11px] uppercase tracking-wider text-secondary">
              <span>Dossier Chronology</span>
              <span>/</span>
              <span className="text-primary font-semibold">
                Series IV: Historical Micrographic Corpus
              </span>
              <span>/</span>
              <span className="text-on-surface-variant">Archival Reel ID: GA-VA-NC-SC-101Y</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-ui-label text-[10px]">
              <span className="bg-surface-container-highest px-2.5 py-1 rounded text-on-surface-variant font-medium">
                2,265 FACSIMILE MICROFORMS INDEXED
              </span>
              <span className="inline-flex items-center gap-1 bg-surface-container-high px-2.5 py-1 rounded text-tertiary">
                <span className="material-symbols-outlined text-[14px]">account_balance</span>
                TEI-P5 CONCORDANCE VERIFIED
              </span>
            </div>
          </div>

          {/* Main Editorial Broadsheet Masthead Box */}
          <div className="bg-surface-container p-6 lg:p-10 rounded-lg border border-outline-variant/25 shadow-xs relative overflow-hidden">
            <div className="relative z-10 max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 mb-2 font-ui-label text-[11px] uppercase tracking-wider">
                <span className="text-primary font-bold">Scholarly Chronology (1876–1977)</span>
                <span className="text-outline">·</span>
                <span className="text-on-secondary-container">
                  Special Investigative Monograph · Series Vol. IV
                </span>
              </div>

              <h1 className="font-display-serif text-[34px] sm:text-[44px] lg:text-[52px] text-primary mb-3 leading-[1.08] tracking-tight [text-wrap:balance]">
                Chronology of Contradiction: 101 Years Across the Southern Black Press
              </h1>

              <p className="font-body-prose text-[18px] text-secondary mb-6 leading-relaxed">
                A dynamic chronological inspection of 2,265 microform pages, courtroom dockets,
                editorial campaigns, and shifting metaphysical terminology across Georgia, Virginia,
                North Carolina, and South Carolina.
              </p>

              {/* Historical Metric Sparks */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-outline-variant/30">
                <div className="flex flex-col">
                  <span className="font-display-serif text-[26px] text-primary font-semibold tabular-nums">
                    101
                  </span>
                  <span className="font-ui-label text-[10px] text-on-secondary-container uppercase tracking-wider">
                    Years Documented
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-display-serif text-[26px] text-primary font-semibold tabular-nums">
                    6
                  </span>
                  <span className="font-ui-label text-[10px] text-on-secondary-container uppercase tracking-wider">
                    Regional Broadsheets
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-display-serif text-[26px] text-primary font-semibold tabular-nums">
                    16
                  </span>
                  <span className="font-ui-label text-[10px] text-on-secondary-container uppercase tracking-wider">
                    Atlanta Daily World Cases
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-display-serif text-[26px] text-primary font-semibold tabular-nums">
                    100%
                  </span>
                  <span className="font-ui-label text-[10px] text-on-secondary-container uppercase tracking-wider">
                    Library of Congress Mirrored
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Controls & Multi-dimensional Filter Bar */}
      <section className="sticky top-20 z-30 bg-surface/95 backdrop-blur-md shadow-xs border-y border-outline-variant/25 py-3">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-4 flex-wrap pb-2 border-b border-outline-variant/30">
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar w-full xl:w-auto">
              <span className="font-ui-label text-[10px] uppercase text-secondary font-bold mr-1 shrink-0 flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px]">calendar_view_week</span>
                Era:
              </span>
              {[
                { key: 'all', label: 'All Decades (1876–1977)' },
                { key: 'reconstruction', label: 'Reconstruction & Gilded Age (1876–1899)' },
                { key: 'jimcrow', label: 'Jim Crow & Public Health (1900–1929)' },
                { key: 'depression', label: 'Depression & Malpractice (1930–1949)' },
                { key: 'civilrights', label: 'Civil Rights & Cosmology (1950–1977)' },
              ].map((e) => (
                <button
                  key={e.key}
                  type="button"
                  onClick={() => setEraFilter(e.key)}
                  className={`px-2.5 py-1 rounded font-ui-label text-[11px] transition-colors whitespace-nowrap shrink-0 ${
                    eraFilter === e.key
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container-high hover:bg-surface-variant text-on-surface'
                  }`}
                >
                  {e.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-ui-label text-[10px] uppercase text-secondary font-semibold hidden md:inline">
                Source Type:
              </span>
              <button
                type="button"
                onClick={() => setOnlyImages((v) => !v)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded font-ui-label text-[11px] transition-colors whitespace-nowrap ${
                  onlyImages
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-highest text-on-surface hover:bg-primary-container hover:text-on-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">image</span>
                <span>Microform Images (5)</span>
              </button>
              <button
                type="button"
                onClick={() => setOnlyOcr((v) => !v)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded font-ui-label text-[11px] transition-colors whitespace-nowrap ${
                  onlyOcr
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-highest text-on-surface hover:bg-primary-container hover:text-on-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">document_scanner</span>
                <span>OCR Transcripts (9)</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-6 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="font-ui-label text-[10px] uppercase text-secondary font-semibold shrink-0">
                Broadsheet:
              </span>
              {[
                { key: 'all', label: 'All Outlets' },
                { key: 'savannah', label: 'Savannah Tribune (GA)' },
                { key: 'richmond', label: 'Richmond Planet (VA)' },
                { key: 'palmetto', label: 'Palmetto Leader (SC)' },
                { key: 'atlanta', label: 'Atlanta Daily World (GA)' },
                { key: 'carolina', label: 'Carolina Times (NC)' },
              ].map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setPaperFilter(p.key)}
                  className={`font-ui-label text-[11px] px-2 py-0.5 rounded whitespace-nowrap shrink-0 transition-colors ${
                    paperFilter === p.key
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="md:col-span-6 flex items-center justify-start md:justify-end gap-1.5 overflow-x-auto no-scrollbar">
              <span className="font-ui-label text-[10px] uppercase text-secondary font-semibold shrink-0">
                Axis:
              </span>
              {[
                { key: 'all', label: 'All Themes' },
                { key: 'commerce', label: 'Commercial Ads' },
                { key: 'health', label: 'Root vs Medicine' },
                { key: 'pulpit', label: 'Pulpit vs Mediums' },
                { key: 'court', label: 'Police Court' },
                { key: 'cosmology', label: 'Cosmology' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setThemeFilter(t.key)}
                  className={`font-ui-label text-[11px] px-2 py-0.5 rounded whitespace-nowrap shrink-0 transition-colors ${
                    themeFilter === t.key
                      ? 'bg-secondary-container text-on-secondary-fixed font-semibold'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chronological Timeline Broadsheet Corpus Grid */}
      <section className="w-full max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Chronological Spine (8 Columns) */}
          <div className="lg:col-span-8 flex flex-col space-y-10 relative">
            <div className="absolute left-4 md:left-8 top-4 bottom-4 w-[2px] bg-outline-variant/40 -z-10" />

            {filteredNodes.length === 0 ? (
              <div className="ml-10 md:ml-20 bg-surface-container-low p-8 rounded border border-outline-variant/30 text-center">
                <p className="font-body-prose text-secondary mb-3">
                  No timeline milestones matched this combination of era, broadsheet, and thematic
                  filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEraFilter('all');
                    setPaperFilter('all');
                    setThemeFilter('all');
                    setOnlyImages(false);
                    setOnlyOcr(false);
                  }}
                  className="px-4 py-1.5 rounded bg-primary text-on-primary font-ui-label text-xs uppercase tracking-wider"
                >
                  Reset Timeline Filters
                </button>
              </div>
            ) : (
              filteredNodes.map((node) => (
                <article
                  key={node.id}
                  id={node.id}
                  className="relative pl-10 md:pl-20 group transition-all duration-200"
                >
                  <div
                    className={`absolute left-4 md:left-8 top-3 w-5 h-5 rounded-full bg-surface-container-lowest border-4 -translate-x-1/2 group-hover:scale-110 transition-transform ${
                      node.tagTone === 'error' ? 'border-error' : 'border-primary'
                    }`}
                  />

                  {/* Chronology Header Docket */}
                  <div
                    className={`rounded-t px-4 py-2 flex flex-wrap items-center justify-between gap-2 border-b ${
                      node.tagTone === 'error'
                        ? 'bg-error-container/40 border-error/20'
                        : 'bg-surface-container-high border-outline-variant/30'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 font-ui-label text-[11px]">
                      <span
                        className={`font-display-serif text-[19px] font-semibold tabular-nums ${
                          node.tagTone === 'error' ? 'text-error' : 'text-primary'
                        }`}
                      >
                        {node.year}
                      </span>
                      <span className="text-secondary">·</span>
                      <span className="font-bold text-on-surface">{node.paperLabel}</span>
                      <span className="text-on-surface-variant">{node.locationLabel}</span>
                    </div>

                    <div className="flex items-center gap-1.5 font-ui-label text-[10px]">
                      <span
                        className={`px-2 py-0.5 rounded font-semibold ${
                          node.tagTone === 'error'
                            ? 'bg-error text-on-error'
                            : node.tagTone === 'primary'
                              ? 'bg-primary text-on-primary'
                              : node.tagTone === 'secondary'
                                ? 'bg-secondary-container text-on-secondary-fixed'
                                : 'bg-tertiary-container text-on-tertiary-container'
                        }`}
                      >
                        {node.tagLabel}
                      </span>
                      <span className="bg-surface-container-lowest text-secondary px-2 py-0.5 rounded font-archival-mono">
                        {node.reelRef}
                      </span>
                    </div>
                  </div>

                  {/* Main Broadside Card Content */}
                  <div className="bg-surface-container-low p-5 md:p-6 rounded-b border border-t-0 border-outline-variant/25 shadow-xs hover:shadow-md transition-shadow">
                    <h2
                      onClick={() => setDrawerNodeId(node.id)}
                      className={`font-display-serif text-[26px] md:text-[30px] text-on-surface mb-2 transition-colors cursor-pointer leading-snug ${
                        node.tagTone === 'error' ? 'hover:text-error' : 'hover:text-primary'
                      }`}
                    >
                      {node.title}
                    </h2>

                    <p className="font-body-prose text-[16px] text-on-surface-variant mb-4 leading-relaxed">
                      {node.summary}
                    </p>

                    {/* Optional Image + Quote Grid */}
                    {node.imageUrl && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-surface-container p-4 rounded border border-outline-variant/25 mb-3">
                        <div className="md:col-span-5 relative overflow-hidden rounded bg-surface-dim h-48 md:h-auto min-h-[168px]">
                          <ArchivalImage
                            src={node.imageUrl}
                            alt={node.imageAlt || node.title}
                            className="w-full h-full object-cover grayscale contrast-125"
                            fallbackTitle={node.paperLabel}
                            fallbackSubtitle={node.reelRef}
                          />
                          {node.imageBadge && (
                            <div className="absolute bottom-1.5 right-1.5 bg-inverse-surface/85 text-inverse-on-surface font-ui-label text-[10px] px-2 py-0.5 rounded flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px]">search</span>
                              {node.imageBadge}
                            </div>
                          )}
                        </div>
                        <div className="md:col-span-7 flex flex-col justify-between gap-2">
                          <div>
                            {node.quoteAttribution && (
                              <span className="font-ui-label text-[10px] text-primary uppercase font-bold block mb-1">
                                {node.quoteAttribution}
                              </span>
                            )}
                            <blockquote className="font-body-prose text-[14px] text-on-surface italic leading-relaxed">
                              {node.quote}
                            </blockquote>
                          </div>
                          <div className="pt-2 flex items-center justify-end">
                            <button
                              type="button"
                              onClick={() => setDrawerNodeId(node.id)}
                              className="text-primary hover:text-primary-container font-ui-label text-[11px] font-semibold flex items-center gap-1"
                            >
                              <span>{node.actionLabel || 'Inspect Microfiche'}</span>
                              <span className="material-symbols-outlined text-[15px]">
                                arrow_forward
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Optional Callout Box */}
                    {node.calloutBox && (
                      <div className="bg-surface-container p-4 rounded border border-outline-variant/25 space-y-2 mb-3">
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-primary text-[22px] shrink-0 mt-0.5">
                            {node.calloutBox.icon}
                          </span>
                          <div className="flex-1">
                            <span className="font-ui-label text-[11px] uppercase font-bold text-primary block mb-1">
                              {node.calloutBox.label}
                            </span>
                            <p className="font-body-prose text-[14px] text-on-surface italic leading-relaxed">
                              {node.calloutBox.text}
                            </p>
                            {node.calloutBox.meta && (
                              <div className="mt-2 font-ui-label text-[11px] text-secondary">
                                {node.calloutBox.meta}
                              </div>
                            )}
                          </div>
                        </div>
                        {node.actionLabel && (
                          <div className="flex justify-end pt-1">
                            <button
                              type="button"
                              onClick={() => setDrawerNodeId(node.id)}
                              className="bg-primary text-on-primary hover:bg-primary-container px-3 py-1.5 rounded font-ui-label text-[11px] uppercase transition-colors"
                            >
                              {node.actionLabel}
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Optional Sub-blocks (e.g. 1913-1915) */}
                    {node.subBlocks && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        {node.subBlocks.map((sb, idx) => (
                          <div
                            key={idx}
                            className="bg-surface-container p-4 rounded border border-outline-variant/25"
                          >
                            <span
                              className={`font-ui-label text-[11px] uppercase font-bold block mb-1 ${
                                sb.highlightPrimary ? 'text-primary' : 'text-secondary'
                              }`}
                            >
                              {sb.label}
                            </span>
                            <p className="font-body-prose text-[14px] text-on-surface-variant">
                              {sb.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Keywords & Drawer Trigger */}
                    <div className="mt-3 pt-2 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2">
                      {node.keywords ? (
                        <div className="font-ui-label text-[11px] text-secondary">
                          <span className="font-semibold text-on-surface-variant mr-1.5">
                            Keywords:
                          </span>
                          {node.keywords.join(' · ')}
                        </div>
                      ) : (
                        <span className="font-ui-label text-[11px] text-secondary">
                          Click title to open TEI-XML transcription dossier
                        </span>
                      )}
                      {!node.imageUrl && !node.calloutBox && (
                        <button
                          type="button"
                          onClick={() => setDrawerNodeId(node.id)}
                          className="font-ui-label text-[11px] text-primary font-semibold hover:underline flex items-center gap-1"
                        >
                          <span>Inspect Microfiche</span>
                          <span className="material-symbols-outlined text-[15px]">
                            arrow_forward
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Right Column: Marginalia Dossier, Analytical Sparklines & Metadata Ledger (4 Columns) */}
          <aside className="lg:col-span-4 flex flex-col space-y-6">
            <div className="bg-surface-container-high p-6 rounded-lg border border-outline-variant/25 shadow-xs">
              <div className="flex items-center gap-2 mb-1 text-primary">
                <span className="material-symbols-outlined text-[20px]">biotech</span>
                <span className="font-ui-label text-[11px] uppercase font-bold tracking-wider">
                  Methodological Docket
                </span>
              </div>
              <h3 className="font-display-serif text-[24px] text-on-surface mb-2">
                The Double-Voiced Press
              </h3>
              <p className="font-body-prose text-[14px] text-secondary mb-5 leading-relaxed">
                The historical Black press maintained an acute structural paradox: editorial boards
                championed bourgeois Victorian uplift and biomedical modernization, while the
                classified columns functioned as the commercial lifeblood of urban spiritual workers,
                herbal apothecaries, and ancestral mediums.
              </p>

              {/* Distribution Chart */}
              <div className="bg-surface-container-lowest p-4 rounded border border-outline-variant/25">
                <span className="font-ui-label text-[10px] uppercase text-on-secondary-container font-semibold block mb-2">
                  Corpus Frequency (1876–1977)
                </span>
                <svg
                  className="w-full h-24 text-primary"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 300 100"
                >
                  <line
                    stroke="currentColor"
                    strokeDasharray="2 2"
                    strokeOpacity="0.15"
                    x1="0"
                    x2="300"
                    y1="25"
                    y2="25"
                  />
                  <line
                    stroke="currentColor"
                    strokeDasharray="2 2"
                    strokeOpacity="0.15"
                    x1="0"
                    x2="300"
                    y1="50"
                    y2="50"
                  />
                  <line
                    stroke="currentColor"
                    strokeDasharray="2 2"
                    strokeOpacity="0.15"
                    x1="0"
                    x2="300"
                    y1="75"
                    y2="75"
                  />
                  <path
                    d="M 0 80 Q 75 10, 150 40 T 300 85"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M 0 95 Q 100 90, 200 15 T 300 90"
                    fill="none"
                    stroke="#ba1a1a"
                    strokeDasharray="4 2"
                    strokeWidth="2"
                  />
                  <path
                    d="M 0 98 Q 150 95, 240 80 T 300 20"
                    fill="none"
                    stroke="#ba9962"
                    strokeWidth="2"
                  />
                </svg>
                <div className="flex items-center justify-between text-[10px] font-archival-mono text-secondary pt-1 tabular-nums">
                  <span>1876</span>
                  <span>1925</span>
                  <span>1948</span>
                  <span>1977</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-3 text-[10px] font-ui-label">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-primary inline-block" /> Commercial Ads
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-error inline-block" /> Malpractice Trials
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-on-tertiary-container inline-block" /> Cosmology
                    Framing
                  </span>
                </div>
              </div>
            </div>

            {/* Archival Geographic Repository Map Callout */}
            <div className="bg-surface-container p-5 rounded-lg border border-outline-variant/25 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="font-ui-label text-[11px] uppercase font-bold text-primary">
                  Microform Provenance
                </span>
                <span className="font-ui-label text-[11px] text-secondary font-semibold">
                  4 States
                </span>
              </div>
              <div className="w-full h-44 rounded relative overflow-hidden mb-3 shadow-inner bg-surface-dim">
                <ArchivalImage
                  src={REPOSITORY_MAP_URL}
                  alt="Regional historical archive map across Georgia, South Carolina, Virginia, and North Carolina"
                  className="w-full h-full object-cover"
                  fallbackTitle="Regional Archive Network"
                  fallbackSubtitle="GA · SC · VA · NC"
                />
                <div className="absolute inset-0 bg-primary/15 pointer-events-none" />
                <div className="absolute bottom-2 left-2 bg-surface/90 backdrop-blur-xs px-2.5 py-1 rounded font-ui-label text-[11px] text-on-surface">
                  Primary Corpus Hub: Chatham County, GA
                </div>
              </div>
              <ul className="font-body-prose text-[14px] space-y-1.5 text-secondary">
                <li className="flex justify-between">
                  <span>Savannah Tribune (GA):</span>
                  <strong className="text-on-surface tabular-nums">712 reels</strong>
                </li>
                <li className="flex justify-between">
                  <span>Atlanta Daily World (GA):</span>
                  <strong className="text-on-surface tabular-nums">608 reels</strong>
                </li>
                <li className="flex justify-between">
                  <span>Richmond Planet (VA):</span>
                  <strong className="text-on-surface tabular-nums">395 reels</strong>
                </li>
                <li className="flex justify-between">
                  <span>Carolina Times (NC):</span>
                  <strong className="text-on-surface tabular-nums">310 reels</strong>
                </li>
                <li className="flex justify-between">
                  <span>Palmetto Leader (SC):</span>
                  <strong className="text-on-surface tabular-nums">240 reels</strong>
                </li>
              </ul>
            </div>

            {/* Scholarly Citation & Export Widget */}
            <div className="bg-surface-container-low p-5 rounded-lg shadow-xs border border-outline-variant/30">
              <div className="flex items-center gap-1.5 text-primary mb-2">
                <span className="material-symbols-outlined text-[18px]">format_quote</span>
                <span className="font-ui-label text-[11px] uppercase font-bold tracking-wider">
                  Citation Protocol
                </span>
              </div>
              <p className="font-archival-mono text-[12px] text-on-surface-variant bg-surface p-3 rounded border border-outline-variant/25 mb-3 select-all leading-relaxed">
                The Southern Press Archival Review. “Chronology of Contradiction: 101 Years Across
                the Southern Black Press (1876–1977).” Digital Monograph Series IV, DOI:
                10.1086/spar.2024.04.
              </p>
              <button
                type="button"
                onClick={handleExportBibtex}
                className="w-full bg-primary text-on-primary hover:bg-primary-container px-3 py-2 rounded font-ui-label text-[11px] uppercase font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {bibtexCopied ? 'check' : 'download'}
                </span>
                <span>{bibtexCopied ? 'BibTeX Copied to Clipboard' : 'Export BibTeX / Zotero'}</span>
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Right-Hand Sliding Archival Evidence Inspector Drawer */}
      {activeDrawerNode && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex justify-end"
          onClick={() => setDrawerNodeId(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-surface h-full shadow-2xl overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Archival Evidence Inspector"
          >
            <div className="sticky top-0 bg-surface-container-high px-5 py-3.5 border-b border-outline-variant/40 flex items-center justify-between z-20">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  find_in_page
                </span>
                <span className="font-ui-label text-[11px] uppercase tracking-wider font-bold text-on-surface">
                  Archival Evidence Inspector
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onToggleBookmark({
                      id: `tl-${activeDrawerNode.id}`,
                      title: activeDrawerNode.title,
                      subtitle: `${activeDrawerNode.year} · ${activeDrawerNode.paperLabel}`,
                      page: 'timeline',
                      targetId: activeDrawerNode.id,
                    })
                  }
                  className="px-2.5 py-1 rounded bg-surface text-primary font-ui-label text-[11px] uppercase font-semibold border border-outline-variant/40 flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {bookmarks.some((b) => b.id === `tl-${activeDrawerNode.id}`)
                      ? 'bookmark_added'
                      : 'bookmark_add'}
                  </span>
                  <span>
                    {bookmarks.some((b) => b.id === `tl-${activeDrawerNode.id}`) ? 'Saved' : 'Save'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerNodeId(null)}
                  className="p-1 rounded hover:bg-surface-variant text-on-surface transition-colors"
                  aria-label="Close inspector"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div className="border-b border-outline-variant/30 pb-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="bg-primary text-on-primary px-2 py-0.5 rounded font-ui-label text-[10px] uppercase font-bold">
                    {activeDrawerNode.year}
                  </span>
                  <span className="text-on-surface-variant font-ui-label text-[12px]">
                    {activeDrawerNode.drawer.paperFull}
                  </span>
                </div>
                <h2 className="font-display-serif text-[28px] text-primary leading-tight mb-2">
                  {activeDrawerNode.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 font-ui-label text-[11px] text-secondary">
                  <span className="bg-surface-container px-2 py-0.5 rounded font-archival-mono">
                    {activeDrawerNode.drawer.locNumber}
                  </span>
                  <span>·</span>
                  <span className="text-on-secondary-container font-semibold">
                    {activeDrawerNode.drawer.themeFull}
                  </span>
                </div>
              </div>

              {activeDrawerNode.imageUrl && (
                <div className="relative bg-surface-dim rounded-lg overflow-hidden h-64 border border-outline-variant/40">
                  <ArchivalImage
                    src={activeDrawerNode.imageUrl}
                    alt={activeDrawerNode.drawer.imagePrompt}
                    className="w-full h-full object-cover grayscale contrast-125"
                    fallbackTitle={activeDrawerNode.drawer.paperFull}
                    fallbackSubtitle={activeDrawerNode.drawer.locNumber}
                  />
                  <div className="absolute bottom-2 left-2 bg-inverse-surface/85 text-inverse-on-surface font-ui-label text-[10px] px-2.5 py-1 rounded">
                    Facsimile Call Number: {activeDrawerNode.drawer.locNumber}
                  </div>
                </div>
              )}

              <div>
                <span className="font-ui-label text-[11px] uppercase font-bold text-primary block mb-1.5">
                  Authentic TEI-XML Transcription
                </span>
                <div className="bg-surface-container p-4 rounded border border-outline-variant/25 font-body-prose text-[14px] text-on-surface whitespace-pre-line leading-relaxed">
                  {activeDrawerNode.drawer.fullTranscript}
                </div>
              </div>

              <div>
                <span className="font-ui-label text-[11px] uppercase font-bold text-secondary block mb-1.5">
                  Curatorial &amp; Methodological Commentary
                </span>
                <p className="font-body-prose text-[14px] text-on-surface-variant leading-relaxed">
                  {activeDrawerNode.drawer.editorialNotes}
                </p>
              </div>

              <div className="bg-surface-container-low p-3.5 rounded border border-outline-variant/25 flex items-center justify-between">
                <span className="font-archival-mono text-[11px] text-secondary">
                  IIIF Manifest: spar.unc.edu/manifest/{activeDrawerNode.id}.json
                </span>
                <span className="font-ui-label text-[11px] text-primary font-bold">
                  TEI-P5 Verified
                </span>
              </div>
            </div>

            <div className="sticky bottom-0 bg-surface-container-high px-5 py-3 border-t border-outline-variant/40 flex items-center justify-between mt-auto">
              <span className="font-ui-label text-[11px] text-secondary">
                Library of Congress Chronicling America Mirror
              </span>
              <button
                type="button"
                onClick={() => setDrawerNodeId(null)}
                className="px-4 py-1.5 bg-primary text-on-primary rounded font-ui-label text-[11px] uppercase font-semibold hover:bg-primary-container transition-colors"
              >
                Dismiss Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
