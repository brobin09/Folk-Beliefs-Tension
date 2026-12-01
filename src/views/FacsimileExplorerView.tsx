import React, { useMemo, useState } from 'react';
import {
  COMPARATIVE_MATRIX_ROWS,
  FACSIMILE_DOSSIERS,
} from '../data/archivalData';
import { BookmarkItem } from '../types';

interface FacsimileExplorerViewProps {
  initialDocId?: string;
  bookmarks: BookmarkItem[];
  onToggleBookmark: (item: BookmarkItem) => void;
}

export const FacsimileExplorerView: React.FC<FacsimileExplorerViewProps> = ({
  initialDocId,
  bookmarks,
  onToggleBookmark,
}) => {
  const [paperFilter, setPaperFilter] = useState<string>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [layerMode, setLayerMode] = useState<'facsimile' | 'ocr' | 'docket'>('facsimile');
  const [isNegative, setIsNegative] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [mountedId, setMountedId] = useState<string>(
    initialDocId && FACSIMILE_DOSSIERS.some((d) => d.id === initialDocId)
      ? initialDocId
      : FACSIMILE_DOSSIERS[0].id
  );
  const [citationFormat, setCitationFormat] = useState<'chicago' | 'bibtex' | 'marc21'>('chicago');
  const [copiedState, setCopiedState] = useState(false);
  const [fullResOpen, setFullResOpen] = useState(false);

  const mountedDoc = useMemo(
    () => FACSIMILE_DOSSIERS.find((d) => d.id === mountedId) ?? FACSIMILE_DOSSIERS[0],
    [mountedId]
  );

  const filteredDossiers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FACSIMILE_DOSSIERS.filter((doc) => {
      const matchPaper = paperFilter === 'all' || doc.paperKey === paperFilter;
      const matchSubject = subjectFilter === 'all' || doc.category === subjectFilter;
      const matchQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.paperName.toLowerCase().includes(q) ||
        doc.excerpt.toLowerCase().includes(q) ||
        doc.datePage.toLowerCase().includes(q);
      return matchPaper && matchSubject && matchQuery;
    });
  }, [paperFilter, subjectFilter, searchQuery]);

  const activeCitationString =
    citationFormat === 'chicago'
      ? mountedDoc.chicagoCitation
      : citationFormat === 'bibtex'
        ? mountedDoc.bibtexCitation
        : mountedDoc.marc21Citation;

  const handleCopyCitation = () => {
    navigator.clipboard?.writeText(activeCitationString);
    setCopiedState(true);
    window.setTimeout(() => setCopiedState(false), 2000);
  };

  const handleExportCsv = () => {
    const headers = [
      'Practice Taxonomy',
      'Sublabel',
      'Broadsheet Clergy Denunciation',
      'Practitioner Self-Definition',
      'Economic Footprint',
      'Primary Archival Accession',
    ];
    const escapeCell = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const rows = COMPARATIVE_MATRIX_ROWS.map((r) =>
      [
        r.taxonomy,
        r.sublabel,
        `${r.denunciation} ${r.denunciationCite}`,
        r.selfDefinition,
        `${r.economicFootprint}${r.economicDetail}`,
        r.accession,
      ]
        .map(escapeCell)
        .join(',')
    );
    const csv = [headers.map(escapeCell).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SPAR_Semantic_Battleground_Matrix.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const isSaved = bookmarks.some((b) => b.id === `fac-${mountedDoc.id}`);

  return (
    <div className="flex flex-col w-full">
      {/* Top Archival Collection Provenance Banner */}
      <div className="w-full bg-surface-container-high py-2.5 px-5 md:px-10 lg:px-16 border-b border-outline-variant/25">
        <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2 text-on-surface-variant font-ui-label text-[11px]">
          <div className="flex items-center flex-wrap gap-2.5">
            <span className="px-2 py-0.5 bg-primary text-on-primary uppercase tracking-widest font-bold rounded-xs">
              Dossier Workstation
            </span>
            <span className="font-semibold text-on-surface">
              Archive ID: SP-HIST-FOLK-1880-1977
            </span>
            <span className="hidden sm:inline text-secondary">/</span>
            <span className="hidden sm:inline">Chronicling America &amp; DigitalNC Cross-Index</span>
            <span className="hidden lg:inline text-secondary">/</span>
            <span className="hidden lg:inline">
              Curated by Dr. Marcus Vance &amp; The Historical Press Collaborative
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-primary-container font-medium">
              Reel 14-B Mounted (400 DPI)
            </span>
            <span className="text-secondary">|</span>
            <span className="uppercase tracking-widest">Access: Academic Open Access</span>
          </div>
        </div>
      </div>

      {/* Primary Header & Filter Console */}
      <section className="w-full bg-surface py-8 px-5 md:px-10 lg:px-16">
        <div className="max-w-[1360px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-1 font-ui-label text-[11px] uppercase tracking-wider">
              <span className="text-primary font-bold">Micrographic Apparatus &amp; Serial Corpus</span>
              <span className="text-on-surface-variant">·</span>
              <span className="text-secondary">Series IV: Folk Belief &amp; The Commercial Press</span>
            </div>
            <h1 className="font-display-serif text-[32px] sm:text-[38px] text-on-surface tracking-tight leading-tight">
              Primary Facsimile Reader &amp; Historical Citation Explorer
            </h1>
            <p className="font-body-prose text-[16px] text-on-surface-variant mt-2 leading-relaxed">
              Interactive microfiche inspection desk examining verified newsprint facsimiles,
              classified advertising registries, and editorial broadsheet disputes regarding hoodoo,
              divine healing, and metaphysical commerce across the historic Black serial press
              (1876–1977).
            </p>
          </div>

          {/* Quick Metrics Ribbon */}
          <div className="flex items-stretch gap-3 bg-surface-container p-3 rounded border border-outline-variant/25 shrink-0">
            <div className="px-3 py-1 flex flex-col justify-center">
              <span className="font-ui-label text-[10px] uppercase tracking-widest text-secondary">
                Corpus Issues
              </span>
              <span className="font-display-serif text-[22px] text-primary font-bold tabular-nums">
                4,286
              </span>
            </div>
            <div className="w-px bg-outline-variant/40" />
            <div className="px-3 py-1 flex flex-col justify-center">
              <span className="font-ui-label text-[10px] uppercase tracking-widest text-secondary">
                Extracted Ads
              </span>
              <span className="font-display-serif text-[22px] text-on-surface font-bold tabular-nums">
                1,842
              </span>
            </div>
            <div className="w-px bg-outline-variant/40" />
            <div className="px-3 py-1 flex flex-col justify-center">
              <span className="font-ui-label text-[10px] uppercase tracking-widest text-secondary">
                Jurisdictions
              </span>
              <span className="font-display-serif text-[22px] text-on-surface font-bold tabular-nums">
                18 States
              </span>
            </div>
          </div>
        </div>

        {/* Broadsheet Filter Bar & Layer Toggles */}
        <div className="max-w-[1360px] mx-auto mt-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-surface-container-low p-4 rounded border border-outline-variant/25">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0 no-scrollbar">
            {[
              { key: 'all', label: 'All Broadsheets (4.2k)' },
              { key: 'adw', label: 'Atlanta Daily World (GA)' },
              { key: 'savannah', label: 'Savannah Tribune (GA)' },
              { key: 'richmond', label: 'Richmond Planet (VA)' },
              { key: 'palmetto', label: 'Palmetto Leader (SC)' },
              { key: 'carolina', label: 'Carolina Times (NC)' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setPaperFilter(item.key)}
                className={`font-ui-label text-[11px] uppercase tracking-wider px-3 py-1.5 rounded font-medium transition-colors whitespace-nowrap shrink-0 ${
                  paperFilter === item.key
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 self-start xl:self-center shrink-0">
            <span className="font-ui-label text-[10px] uppercase tracking-widest text-secondary mr-1">
              Layer:
            </span>
            {[
              { key: 'facsimile', icon: 'photo_library', label: 'Verified Facsimile' },
              { key: 'ocr', icon: 'subject', label: 'OCR Transcription' },
              { key: 'docket', icon: 'gavel', label: 'Legal Dockets' },
            ].map((l) => (
              <button
                key={l.key}
                type="button"
                onClick={() => setLayerMode(l.key as 'facsimile' | 'ocr' | 'docket')}
                className={`flex items-center gap-1.5 font-ui-label text-[11px] px-2.5 py-1.5 rounded font-medium transition-colors whitespace-nowrap ${
                  layerMode === l.key
                    ? 'bg-surface text-primary shadow-xs border border-primary/30'
                    : 'bg-surface-container hover:bg-surface text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">{l.icon}</span>
                <span>{l.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Split-Pane Workspace */}
      <section className="w-full bg-surface-container-low py-8 px-5 md:px-10 lg:px-16 border-y border-outline-variant/25">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Microfilm Station & Illuminated Facsimile (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Microfilm Rig Control Console */}
            <div className="bg-surface-container-highest px-4 py-2.5 rounded-t border border-outline-variant/30 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">lens_blur</span>
                <span className="font-ui-label text-[11px] uppercase tracking-wider font-bold text-on-surface">
                  Microfilm Reel Station 04
                </span>
                <span className="font-ui-label text-[10px] text-secondary bg-surface-container px-2 py-0.5 rounded">
                  35mm Agfa Film
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onToggleBookmark({
                      id: `fac-${mountedDoc.id}`,
                      title: mountedDoc.title,
                      subtitle: `${mountedDoc.paperName} · ${mountedDoc.datePage}`,
                      page: 'facsimile',
                      targetId: mountedDoc.id,
                    })
                  }
                  className={`font-ui-label text-[11px] px-2.5 py-1 rounded flex items-center gap-1 transition-colors ${
                    isSaved
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface text-on-surface hover:bg-surface-bright shadow-xs'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {isSaved ? 'bookmark_added' : 'bookmark_add'}
                  </span>
                  <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Bookmark'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsNegative((n) => !n)}
                  title="Toggle negative/positive microfilm inversion"
                  className="font-ui-label text-[11px] px-2.5 py-1 bg-surface text-on-surface hover:bg-surface-bright shadow-xs flex items-center gap-1 rounded"
                >
                  <span className="material-symbols-outlined text-[15px]">contrast</span>
                  <span className="hidden sm:inline">
                    {isNegative ? 'Negative Film' : 'Positive Print'}
                  </span>
                </button>

                <div className="flex items-center bg-surface rounded shadow-xs">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(80, z - 15))}
                    aria-label="Zoom out"
                    className="px-2 py-1 text-on-surface hover:text-primary"
                  >
                    <span className="material-symbols-outlined text-[16px]">zoom_out</span>
                  </button>
                  <span className="font-archival-mono text-[11px] px-1.5 text-secondary font-medium tabular-nums">
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(160, z + 15))}
                    aria-label="Zoom in"
                    className="px-2 py-1 text-on-surface hover:text-primary"
                  >
                    <span className="material-symbols-outlined text-[16px]">zoom_in</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setZoom(100)}
                  aria-label="Reset zoom"
                  title="Recenter frame"
                  className="p-1.5 bg-surface text-on-surface hover:text-primary rounded shadow-xs"
                >
                  <span className="material-symbols-outlined text-[16px]">fit_screen</span>
                </button>
              </div>
            </div>

            {/* Simulated Microfilm Frame / Document Desk */}
            <div className="overflow-auto rounded-b shadow-lg border border-outline-variant/40">
              <div
                style={{
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'top center',
                }}
                className={`relative w-full transition-colors duration-200 p-5 sm:p-7 select-text min-h-[700px] ${
                  isNegative
                    ? 'bg-[#161412] text-[#ebe4d6]'
                    : 'bg-[#f4eee1] text-[#1c1c18]'
                }`}
              >
                {/* Registration Header */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 pb-2 mb-4 border-b ${
                    isNegative ? 'border-[#4a443c]' : 'border-[#c8beac]/70'
                  }`}
                >
                  <div className="flex items-center gap-2 font-archival-mono text-[10px]">
                    <span className="uppercase tracking-widest font-bold">
                      {mountedDoc.frameCode}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 uppercase font-semibold ${
                        isNegative ? 'bg-[#2a2621] text-[#e5c187]' : 'bg-[#e8decd] text-[#2d1d00]'
                      }`}
                    >
                      {mountedDoc.microfilmPos}
                    </span>
                  </div>
                  <div className="font-ui-label text-[11px] italic opacity-75">
                    {mountedDoc.exposureSpec}
                  </div>
                </div>

                {/* Layer Alert Banner if OCR or Legal Docket selected */}
                {layerMode !== 'facsimile' && (
                  <div
                    className={`mb-4 p-3 rounded border text-[13px] font-archival-mono leading-relaxed ${
                      isNegative
                        ? 'bg-[#24201b] border-[#5e5243] text-[#f3ead8]'
                        : 'bg-[#ebe3d3] border-[#c8beac] text-[#1c1c18]'
                    }`}
                  >
                    <div className="font-bold uppercase text-[10px] tracking-wider mb-1 text-[#9e3d53]">
                      {layerMode === 'ocr'
                        ? 'Machine OCR Transcription Layer'
                        : 'Municipal & Judicial Docket Layer'}
                    </div>
                    {layerMode === 'ocr' ? mountedDoc.ocrTranscript : mountedDoc.legalDocketNote}
                  </div>
                )}

                {/* Document Header Masthead */}
                <div
                  className={`text-center mb-5 pb-3 border-b-2 ${
                    isNegative ? 'border-[#ebe4d6]' : 'border-[#1c1c18]'
                  }`}
                >
                  <div className="font-ui-label text-[10px] uppercase tracking-widest font-semibold mb-1 opacity-80">
                    {mountedDoc.mastheadTagline}
                  </div>
                  <h2 className="font-display-serif text-[34px] sm:text-[44px] uppercase tracking-tight font-bold leading-none">
                    {mountedDoc.mastheadTitle}
                  </h2>
                  <div
                    className={`flex flex-wrap items-center justify-between font-ui-label text-[10px] uppercase tracking-wider mt-2 pt-1.5 border-t ${
                      isNegative ? 'border-[#4a443c]' : 'border-[#c8beac]'
                    }`}
                  >
                    <span>{mountedDoc.volIssue}</span>
                    <span className="font-bold">{mountedDoc.dateline}</span>
                    <span>{mountedDoc.pricePage}</span>
                  </div>
                </div>

                {/* Broadsheet Multi-Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {/* Left Column: Lead Editorial (8 cols) */}
                  <div
                    className={`md:col-span-8 flex flex-col pr-0 md:pr-4 border-b md:border-b-0 md:border-r ${
                      isNegative ? 'border-[#4a443c]' : 'border-[#c8beac]'
                    }`}
                  >
                    <div className="mb-4">
                      <span className="font-ui-label text-[10px] uppercase tracking-widest bg-[#68132b] text-white px-2 py-0.5 inline-block mb-1.5 font-bold">
                        {mountedDoc.leadBadge}
                      </span>
                      <h3 className="font-display-serif text-[22px] tracking-tight font-bold leading-tight">
                        {mountedDoc.leadHeadline}
                      </h3>
                      <div className="font-ui-label text-[11px] uppercase tracking-wider mt-1 opacity-75">
                        {mountedDoc.byline}
                      </div>
                    </div>

                    <div className="font-body-prose text-[15px] space-y-4 leading-relaxed text-justify">
                      <p>
                        <span className="float-left font-display-serif text-[50px] text-[#68132b] leading-[0.8] mr-2 pr-1 font-bold pt-1">
                          {mountedDoc.dropCap}
                        </span>
                        {mountedDoc.leadParagraph1}
                      </p>

                      {/* Scholarly Annotation Box */}
                      <div
                        className={`p-3.5 my-3 rounded ${
                          isNegative ? 'bg-[#24201b]' : 'bg-[#ebe3d3]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-ui-label text-[10px] text-[#9e3d53] font-bold uppercase tracking-wider mb-1">
                          <span className="material-symbols-outlined text-[15px]">bookmark</span>
                          <span>{mountedDoc.scholarlyNoteTitle}</span>
                        </div>
                        <p className="font-body-prose text-[13px] italic opacity-90">
                          {mountedDoc.scholarlyNoteBody}
                        </p>
                        <div className="font-ui-label text-[10px] text-right opacity-75 mt-1">
                          {mountedDoc.scholarlyNoteCite}
                        </div>
                      </div>

                      <p>{mountedDoc.leadParagraph2}</p>
                      <p>{mountedDoc.leadParagraph3}</p>
                    </div>

                    <div
                      className={`mt-6 pt-2 border-t flex items-center justify-between font-archival-mono text-[10px] opacity-75 ${
                        isNegative ? 'border-[#4a443c]' : 'border-[#c8beac]'
                      }`}
                    >
                      <span>{mountedDoc.coordinates}</span>
                      <span className="font-semibold">{mountedDoc.lccn}</span>
                    </div>
                  </div>

                  {/* Right Column: Classified & Personals (4 cols) */}
                  <div
                    className={`md:col-span-4 flex flex-col gap-3 p-3 rounded ${
                      isNegative ? 'bg-[#1f1c18]' : 'bg-[#ede5d6]/70'
                    }`}
                  >
                    <div
                      className={`text-center pb-1.5 border-b ${
                        isNegative ? 'border-[#4a443c]' : 'border-[#c8beac]'
                      }`}
                    >
                      <span className="font-ui-label text-[11px] uppercase tracking-widest font-bold block">
                        {mountedDoc.classifiedTitle}
                      </span>
                      <div className="font-ui-label text-[9px] uppercase tracking-wider opacity-75">
                        {mountedDoc.classifiedDate}
                      </div>
                    </div>

                    {mountedDoc.classifiedAds.map((ad, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded shadow-xs ${
                          isNegative
                            ? 'bg-[#2b2621] text-[#ebe4d6]'
                            : 'bg-white text-[#1c1c18]'
                        }`}
                      >
                        <div
                          className={`font-ui-label text-[10px] font-bold uppercase text-center ${
                            ad.highlighted ? 'text-[#9e3d53]' : ''
                          }`}
                        >
                          {ad.title}
                        </div>
                        {ad.subtitle && (
                          <div className="font-ui-label text-[9px] uppercase text-center font-semibold opacity-75 mt-0.5">
                            {ad.subtitle}
                          </div>
                        )}
                        <p className="font-body-prose text-[11px] leading-snug mt-1 text-center">
                          {ad.body}
                        </p>
                        <div
                          className={`font-ui-label text-[9px] text-center font-bold mt-1.5 py-0.5 ${
                            isNegative ? 'bg-[#1d1a16] text-[#e5c187]' : 'bg-[#ede5d6] text-[#554244]'
                          }`}
                        >
                          {ad.footer}
                        </div>
                      </div>
                    ))}

                    <div
                      className={`p-2 rounded text-[11px] leading-tight ${
                        isNegative ? 'bg-[#1a1714]' : 'bg-[#f4eee1]'
                      }`}
                    >
                      <div className="font-ui-label text-[9px] uppercase tracking-wider opacity-75 font-semibold">
                        Ledger Citation Note:
                      </div>
                      <div className="font-body-prose mt-0.5">{mountedDoc.ledgerNote}</div>
                    </div>
                  </div>
                </div>

                {/* Bottom Microfilm Bar */}
                <div
                  className={`mt-6 pt-3 border-t-2 flex flex-wrap items-center justify-between font-ui-label text-[11px] gap-2 ${
                    isNegative ? 'border-[#ebe4d6]' : 'border-[#1c1c18]'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-[#9e3d53]">
                      verified
                    </span>
                    <span>{mountedDoc.corroboration}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="tabular-nums">Magnification: {(zoom / 100).toFixed(2)}x</span>
                    <span>Density: 1.18 D-Max</span>
                    <button
                      type="button"
                      onClick={() => setFullResOpen(true)}
                      className="text-[#9e3d53] font-bold hover:underline"
                    >
                      Open Full Resolution Facsimile (64MB TIFF)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Scholarly Marginalia Context Box */}
            <div className="bg-surface p-4 rounded border border-outline-variant/25 shadow-xs flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-ui-label text-[11px] uppercase tracking-wider text-primary font-bold">
                  Curatorial Diagnostic &amp; Commercial Paradox
                </span>
                <span className="font-archival-mono text-[11px] text-secondary">
                  {mountedDoc.curatorialNoteId}
                </span>
              </div>
              <p className="font-body-prose text-[14px] text-on-surface-variant leading-relaxed">
                {mountedDoc.curatorialBody}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Multi-Filter Primary Source Evidence Ledger (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-surface p-4 rounded border border-outline-variant/25 shadow-xs flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-ui-label text-[11px] uppercase tracking-wider text-on-surface font-bold">
                  Historical Evidence Dossier
                </span>
                <span className="font-ui-label text-[11px] text-primary font-medium tabular-nums">
                  Showing {filteredDossiers.length} Selected Document
                  {filteredDossiers.length === 1 ? '' : 's'}
                </span>
              </div>

              {/* Search Input */}
              <div className="relative w-full">
                <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-secondary text-[18px]">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by actor (e.g. 'Dr. Ford', 'Rev. Becton', 'Alma Clark')..."
                  className="w-full bg-surface-container pl-9 pr-3 py-2 text-on-surface font-body-prose text-[13px] rounded border border-outline-variant/30 focus:outline-none focus:bg-surface focus:border-primary transition-colors"
                />
              </div>

              {/* Subject Classification Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {[
                  { key: 'all', label: 'All Subjects' },
                  { key: 'ads', label: 'Advertising Contradictions' },
                  { key: '1948', label: '1948 Atlanta Campaign' },
                  { key: 'medicine', label: 'Medicine vs Root Doctors' },
                  { key: 'seance', label: '1927 Richmond War' },
                  { key: '1970s', label: '1970s Reassessment' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSubjectFilter(tab.key)}
                    className={`font-ui-label text-[11px] whitespace-nowrap px-2.5 py-1 rounded font-medium transition-colors shrink-0 ${
                      subjectFilter === tab.key
                        ? 'bg-primary text-on-primary shadow-xs'
                        : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Docket Cards */}
            <div className="flex flex-col gap-3 max-h-[760px] overflow-y-auto pr-1">
              {filteredDossiers.length === 0 ? (
                <div className="bg-surface p-6 rounded border border-outline-variant/25 text-center text-secondary font-body-prose text-sm">
                  No dossier cards match the active filters.
                </div>
              ) : (
                filteredDossiers.map((doc) => {
                  const isMounted = doc.id === mountedDoc.id;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setMountedId(doc.id)}
                      className={`bg-surface p-4 rounded border transition-all cursor-pointer flex flex-col gap-2 ${
                        isMounted
                          ? 'border-primary shadow-md ring-1 ring-primary/20'
                          : 'border-outline-variant/30 shadow-xs hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-ui-label text-[10px] bg-surface-container px-2 py-0.5 font-bold uppercase tracking-wider text-primary rounded-xs">
                          {doc.paperName}
                        </span>
                        <span className="font-ui-label text-[11px] text-secondary">
                          {doc.datePage}
                        </span>
                      </div>

                      <h4 className="font-display-serif text-[18px] text-on-surface font-semibold leading-snug">
                        {doc.title}
                      </h4>

                      <p className="font-body-prose text-[13px] text-on-surface-variant line-clamp-3 leading-relaxed">
                        {doc.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-surface-container-high mt-1">
                        <div className="flex items-center gap-1 font-ui-label text-[11px] text-secondary">
                          <span className="material-symbols-outlined text-[15px] text-primary">
                            {doc.badgeIcon}
                          </span>
                          <span>{doc.badgeText}</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMountedId(doc.id);
                          }}
                          className="font-ui-label text-[11px] text-primary font-bold hover:underline flex items-center gap-0.5"
                        >
                          <span>{isMounted ? 'Mounted' : 'Mount on Viewer'}</span>
                          <span className="material-symbols-outlined text-[14px]">
                            {isMounted ? 'check' : 'arrow_forward'}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Academic Citation Generator */}
            <div className="bg-surface-container p-4 rounded border border-outline-variant/30 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-ui-label text-[11px] uppercase tracking-widest font-bold text-on-surface">
                  Academic Citation Generator
                </span>
                <span className="font-ui-label text-[11px] text-secondary">
                  {citationFormat === 'chicago'
                    ? 'Chicago Manual of Style 17th Ed.'
                    : citationFormat === 'bibtex'
                      ? 'BibTeX Format'
                      : 'Library of Congress MARC21'}
                </span>
              </div>

              <pre className="p-3 bg-surface rounded font-archival-mono text-[11px] leading-relaxed text-on-surface-variant select-all border border-outline-variant/30 whitespace-pre-wrap">
                {activeCitationString}
              </pre>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="flex-1 font-ui-label text-[11px] px-3 py-2 bg-primary text-on-primary font-medium hover:bg-primary-container transition-colors rounded flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {copiedState ? 'check' : 'content_copy'}
                  </span>
                  <span>{copiedState ? 'Copied!' : 'Copy Citation'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCitationFormat('chicago');
                    setCopiedState(false);
                  }}
                  className={`font-ui-label text-[11px] px-2.5 py-2 rounded font-medium transition-colors ${
                    citationFormat === 'chicago'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  Chicago
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCitationFormat('bibtex');
                    setCopiedState(false);
                  }}
                  className={`font-ui-label text-[11px] px-2.5 py-2 rounded font-medium transition-colors ${
                    citationFormat === 'bibtex'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  BibTeX
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCitationFormat('marc21');
                    setCopiedState(false);
                  }}
                  className={`font-ui-label text-[11px] px-2.5 py-2 rounded font-medium transition-colors ${
                    citationFormat === 'marc21'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  MARC21
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparative Analytical Matrix Section */}
      <section className="w-full bg-surface py-12 px-5 md:px-10 lg:px-16">
        <div className="max-w-[1360px] mx-auto flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b-2 border-on-surface">
            <div>
              <span className="font-ui-label text-[11px] uppercase tracking-wider text-primary font-bold">
                Comparative Analytical Matrix
              </span>
              <h2 className="font-display-serif text-[32px] md:text-[38px] text-on-surface tracking-tight font-bold mt-1">
                The Semantic Battleground of Supernatural Practice
              </h2>
              <p className="font-body-prose text-[16px] text-on-surface-variant mt-1 max-w-3xl">
                A scholarly taxonomy of how three institutional domains—Orthodox Black Broadsheet
                Clergy, Autonomous Folk Practitioners, and Civil Courts—categorized and monetized
                mystical phenomena between Reconstruction and the Civil Rights era.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-ui-label text-[11px] uppercase tracking-widest text-secondary">
                Export Grid:
              </span>
              <button
                type="button"
                onClick={handleExportCsv}
                className="font-ui-label text-[11px] px-3 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface rounded border border-outline-variant/30 transition-colors"
              >
                CSV Dataset
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="font-ui-label text-[11px] px-3 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface rounded border border-outline-variant/30 transition-colors"
              >
                PDF Facsimile Table
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto bg-surface-container-lowest border border-outline-variant/30 shadow-xs rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high text-on-surface border-b border-outline-variant/40">
                  <th className="p-4 font-ui-label text-[11px] uppercase tracking-wider font-bold">
                    Practice Taxonomy
                  </th>
                  <th className="p-4 font-ui-label text-[11px] uppercase tracking-wider font-bold">
                    Broadsheet Clergy &amp; Editorial Denunciation
                  </th>
                  <th className="p-4 font-ui-label text-[11px] uppercase tracking-wider font-bold">
                    Practitioner Self-Definition &amp; Rationale
                  </th>
                  <th className="p-4 font-ui-label text-[11px] uppercase tracking-wider font-bold">
                    Documented Economic Footprint
                  </th>
                  <th className="p-4 font-ui-label text-[11px] uppercase tracking-wider font-bold">
                    Primary Archival Accession
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high font-body-prose text-[14px] text-on-surface-variant">
                {COMPARATIVE_MATRIX_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 font-semibold text-on-surface align-top">
                      <span className="block text-primary font-bold">{row.taxonomy}</span>
                      <span className="font-ui-label text-[11px] text-secondary font-normal">
                        {row.sublabel}
                      </span>
                    </td>
                    <td className="p-4 align-top">
                      {row.denunciation}
                      <div className="font-ui-label text-[11px] text-primary mt-1">
                        {row.denunciationCite}
                      </div>
                    </td>
                    <td className="p-4 align-top">{row.selfDefinition}</td>
                    <td className="p-4 align-top">
                      <span className="font-semibold text-on-surface">{row.economicFootprint}</span>
                      {row.economicDetail}
                    </td>
                    <td className="p-4 align-top whitespace-nowrap">
                      <span className="font-archival-mono text-[11px] bg-surface-container px-2 py-0.5 rounded">
                        {row.accession}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Archival Preservation & Cooperative Footnotes Tray */}
      <section className="w-full bg-surface-container-high py-8 px-5 md:px-10 lg:px-16 border-t border-outline-variant/30">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 flex flex-col gap-2">
            <span className="font-ui-label text-[11px] uppercase tracking-wider text-on-surface font-bold">
              Microfilm Reproduction &amp; Archival Forensic Standards
            </span>
            <p className="font-body-prose text-[14px] text-on-surface-variant leading-relaxed">
              The facsimiles rendered in this viewer were digitized from silver halide 35mm master
              preservation negatives held by the Library of Congress, the Georgia Historical
              Society, and the University of North Carolina at Chapel Hill’s North Carolina
              Collection. OCR transcriptions have been corrected against original newsprint
              typography through manual dual-operator bibliographic verification.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-1 text-on-surface-variant font-ui-label text-[11px]">
              <span className="font-semibold text-primary">
                Digitization Standard: Federal Agencies Digital Guidelines Initiative (FADGI 4-Star)
              </span>
              <span>·</span>
              <span>Preservation Master: TIFF 6.0 400DPI 8-bit Grayscale</span>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-1.5">
            <span className="font-ui-label text-[11px] uppercase tracking-wider text-on-surface font-bold">
              Permanent Repository Handles
            </span>
            <div className="flex flex-col gap-1.5 font-archival-mono text-[12px] text-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-primary">link</span>
                <span>hdl.loc.gov/loc.gdc/sn83015483.19480127</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-primary">link</span>
                <span>digitalnc.org/record/carolina-times-1977-ashanti</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-primary">link</span>
                <span>archive.org/details/savannahtribune1886-reel02</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Resolution Facsimile Inspection Modal */}
      {fullResOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setFullResOpen(false)}
        >
          <div
            className="w-full max-w-3xl bg-[#f4eee1] text-[#1c1c18] rounded-lg shadow-2xl border border-[#c8beac] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Full Resolution Microform Plate"
          >
            <div className="bg-[#e8decd] px-5 py-3 border-b border-[#c8beac] flex items-center justify-between">
              <div className="font-archival-mono text-[12px] font-bold">
                {mountedDoc.frameCode} · 400 DPI Preservation Plate
              </div>
              <button
                type="button"
                onClick={() => setFullResOpen(false)}
                className="p-1 rounded hover:bg-[#dcd0bc]"
                aria-label="Close plate"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
              <div className="text-center border-b-2 border-[#1c1c18] pb-3">
                <div className="font-ui-label text-[10px] uppercase tracking-widest">
                  {mountedDoc.mastheadTagline}
                </div>
                <h3 className="font-display-serif text-[32px] font-bold uppercase">
                  {mountedDoc.mastheadTitle}
                </h3>
                <div className="font-ui-label text-[11px] uppercase tracking-wider">
                  {mountedDoc.dateline} · {mountedDoc.volIssue}
                </div>
              </div>
              <h4 className="font-display-serif text-[22px] font-bold">{mountedDoc.leadHeadline}</h4>
              <p className="font-body-prose text-[15px] leading-relaxed">
                {mountedDoc.dropCap}
                {mountedDoc.leadParagraph1}
              </p>
              <p className="font-body-prose text-[15px] leading-relaxed">
                {mountedDoc.leadParagraph2}
              </p>
              <p className="font-body-prose text-[15px] leading-relaxed">
                {mountedDoc.leadParagraph3}
              </p>
              <div className="bg-[#ebe3d3] p-3 rounded font-archival-mono text-[12px]">
                <strong>OCR Verification:</strong> {mountedDoc.ocrTranscript}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
