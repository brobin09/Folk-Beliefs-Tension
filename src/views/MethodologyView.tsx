import React, { useState } from 'react';
import { ACCESSION_LEDGER, DATASET_ARTIFACTS } from '../data/archivalData';

export const MethodologyView: React.FC = () => {
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [inspectedDatasetId, setInspectedDatasetId] = useState<string | null>(null);

  const inspectedDataset = DATASET_ARTIFACTS.find((d) => d.id === inspectedDatasetId) ?? null;

  const citationText =
    'Vance, Marcus, and Elena DuBois-Price. 2024. “The Southern Press Archival Review: Digitization Forensics & Archival Provenance (Series IV).” Digital Monograph, University of North Carolina Chapel Hill & Howard University Press. https://doi.org/10.1086/spar.2024.04.meth.';

  const handleCopyCitation = () => {
    navigator.clipboard?.writeText(citationText);
    setCopiedCitation(true);
    window.setTimeout(() => setCopiedCitation(false), 2000);
  };

  const handleDownloadDataset = (filename: string, content: string, ext: string) => {
    const mime =
      ext === 'csv'
        ? 'text/csv;charset=utf-8;'
        : ext === 'jsonld'
          ? 'application/ld+json;charset=utf-8;'
          : 'text/markdown;charset=utf-8;';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Archival Docket Strip */}
      <section className="w-full bg-surface-container-low border-b border-outline-variant/30">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 py-2.5 flex flex-wrap items-center justify-between gap-y-2 text-on-surface-variant font-ui-label text-[10px] uppercase tracking-widest">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 font-semibold text-primary">
              <span className="material-symbols-outlined text-[15px]">verified_user</span>
              SCHOLARLY DOSSIER: SP-AR-2024-METH
            </span>
            <span className="opacity-40">|</span>
            <span>PEER-REVIEW AUDIT: PASS 4.8</span>
            <span className="opacity-40">|</span>
            <span>STANDARDS COMPLIANT: FADGI 4-STAR / TEI P5</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-secondary">RELEASE: OCT 2024</span>
            <span className="bg-surface-variant text-on-surface px-2 py-0.5 font-medium tracking-normal rounded-xs">
              DOI: 10.1086/spar.2024.04.meth
            </span>
          </div>
        </div>
      </section>

      {/* Editorial Dossier Masthead & Overview */}
      <section className="w-full bg-surface py-12">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Title Spine */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-primary font-ui-label text-[11px] uppercase font-semibold tracking-wider">
                <span className="material-symbols-outlined text-[18px]">account_tree</span>
                <span>Digital Humanities Protocol &amp; Historiographical Framework</span>
              </div>
              <h1 className="font-display-serif text-[36px] sm:text-[46px] lg:text-[54px] text-primary tracking-tight leading-[1.08] [text-wrap:balance]">
                Methodology, Digitization Forensics &amp; Archival Provenance
              </h1>
              <p className="font-body-prose text-[19px] text-on-surface max-w-3xl leading-relaxed">
                A transparent accounting of research protocols, optical character recognition
                fidelity, institutional cooperation, and bibliographic apparatus behind the
                1876–1977 Southern Black broadsheet corpus.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-on-surface">
                <div className="bg-surface-container p-4 rounded border border-outline-variant/25 flex flex-col gap-1">
                  <span className="font-ui-label text-[10px] uppercase tracking-wider text-secondary">
                    Pages Transcribed
                  </span>
                  <span className="font-display-serif text-[38px] text-primary leading-none tabular-nums">
                    2,265
                  </span>
                  <span className="font-body-prose text-[13px] text-on-surface-variant">
                    4 Deep-Pass Filtered States
                  </span>
                </div>
                <div className="bg-surface-container p-4 rounded border border-outline-variant/25 flex flex-col gap-1">
                  <span className="font-ui-label text-[10px] uppercase tracking-wider text-secondary">
                    Facsimiles Verified
                  </span>
                  <span className="font-display-serif text-[38px] text-primary leading-none tabular-nums">
                    1,945
                  </span>
                  <span className="font-body-prose text-[13px] text-on-surface-variant">
                    Interleaved ad/gutter checks
                  </span>
                </div>
                <div className="bg-surface-container p-4 rounded border border-outline-variant/25 flex flex-col gap-1">
                  <span className="font-ui-label text-[10px] uppercase tracking-wider text-secondary">
                    Temporal Coverage
                  </span>
                  <span className="font-display-serif text-[38px] text-primary leading-none tabular-nums">
                    101 <span className="text-[18px] font-light">yrs</span>
                  </span>
                  <span className="font-body-prose text-[13px] text-on-surface-variant">
                    1876 (Reconstr.) – 1977
                  </span>
                </div>
              </div>
            </div>

            {/* Right Advisory & Directorate Docket */}
            <div className="lg:col-span-4 bg-surface-container-low p-6 rounded border border-outline-variant/30 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline-variant/40 pb-2">
                <span className="font-ui-label text-[11px] uppercase tracking-wider text-primary font-bold">
                  Directorate &amp; Governance
                </span>
                <span className="font-ui-label text-[10px] text-secondary">SERIES IV</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-ui-label text-[10px] uppercase tracking-wider text-secondary">
                  Project Co-Directors
                </span>
                <p className="font-display-serif text-[19px] text-on-surface font-medium leading-snug">
                  Dr. Marcus Vance
                </p>
                <p className="font-body-prose text-[13px] text-on-surface-variant">
                  Director, The Historical Press Collaborative; Senior Fellow in Digital Humanities,
                  Duke University.
                </p>
                <p className="font-display-serif text-[19px] text-on-surface font-medium leading-snug pt-2">
                  Prof. Elena DuBois-Price
                </p>
                <p className="font-body-prose text-[13px] text-on-surface-variant">
                  Department of African American Studies, Howard University; Senior Archival Consort.
                </p>
              </div>

              <div className="pt-3 flex flex-col gap-2 border-t border-outline-variant/40">
                <span className="font-ui-label text-[10px] uppercase tracking-wider text-secondary">
                  Institutional Partners
                </span>
                <ul className="flex flex-col gap-1.5 font-body-prose text-[13px] text-on-surface">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      account_balance
                    </span>
                    Library of Congress Chronicling America (NDNP)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      library_books
                    </span>
                    DigitalNC (North Carolina Digital Heritage Center)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      museum
                    </span>
                    Schomburg Center for Research in Black Culture (NYPL)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      domain
                    </span>
                    Moorland-Spingarn Research Center, Howard Univ.
                  </li>
                </ul>
              </div>

              <div className="bg-surface-variant/60 p-3 rounded text-on-surface flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                  policy
                </span>
                <p className="font-ui-label text-[11px] text-on-surface-variant leading-relaxed">
                  Conducted pursuant to institutional ethics clearance IRB #23-0889-SPAR. Datasets
                  adhere to the Care &amp; Reparative Description Guidelines for Historic Periodical
                  Scans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: The Multi-Pass Harvesting Protocol */}
      <section className="w-full bg-surface-container py-12 border-y border-outline-variant/25">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 flex flex-col gap-7">
          <div className="flex flex-col gap-1.5 max-w-3xl">
            <div className="flex items-center gap-2 text-primary font-ui-label text-[11px] uppercase font-semibold">
              <span className="material-symbols-outlined text-[18px]">filter_alt</span>
              <span>Algorithmic Ingestion &amp; Archival Filtering</span>
            </div>
            <h2 className="font-display-serif text-[32px] text-on-surface">
              The Four-Pass Harvesting Protocol
            </h2>
            <p className="font-body-prose text-[16px] text-on-surface-variant leading-relaxed">
              Extracting nuanced socio-religious and commercial narratives across twentieth-century
              rural and metropolitan broadsheets demanded progressive triage—ranging from cold
              physical microfilm inspection to rate-limited API harvesting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                pass: 'PASS 01',
                scope: 'LOCAL CORPUS',
                title: 'Local Drive Holdings & HBCU Serials',
                desc: 'Systematic flat-file capture of high-resolution TIFF runs from local Durham drives: The Carolina Times (1937–1994), North Carolina Central University campus broadsheets, and regional ephemera collections.',
                metricLabel: 'Harvest Metrics:',
                metricText: '42 reels; 682,000 raw OCR tokens; zero network rate-limiting.',
              },
              {
                pass: 'PASS 02',
                scope: 'STATE REPOSITORIES',
                title: 'Scraping & Ethical Politeness Throttling',
                desc: 'Dynamic scraping against Georgia Historic Newspapers and state portals. Handled frequent HTTP 429 back-off signals via exponential jitter delays; enforced strict robots.txt compliance for South Carolina repositories.',
                metricLabel: 'Throttle Spec:',
                metricText: 'Max 0.8 req/sec; 12,410 PDF batch segments parsed with OCR fallbacks.',
              },
              {
                pass: 'PASS 03',
                scope: 'CHRONICLING AMERICA',
                title: 'NDNP Federal API Harvest (NC, VA, SC, GA)',
                desc: 'Exhaustive extraction using the Library of Congress NDNP API. Filtered 2,265 key broadsheet pages with prioritized attention to deep urban series: 1,239 pages of Atlanta Daily World, 548 of Richmond Planet, 341 of Savannah Tribune.',
                metricLabel: 'Corpus Volume:',
                metricText: 'METS/ALTO XML metadata parsing with 99.1% header reconstruction.',
              },
              {
                pass: 'PASS 04',
                scope: 'MANUAL FORENSICS',
                title: 'Visual Verification vs. OCR Corruption',
                desc: 'Trained paleographers conducted hand-validation of 1,945 contested excerpts. Overrode severe optical corruption occurring in tight 6-point classifieds, smeared apothecary woodcuts, and interleaved crossword puzzles.',
                metricLabel: 'Human Verification:',
                metricText: '1,945 microfiche clips flagged and double-keyed by primary readers.',
              },
            ].map((p) => (
              <div
                key={p.pass}
                className="bg-surface p-4 rounded border border-outline-variant/25 flex flex-col justify-between shadow-xs"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between font-ui-label text-[10px]">
                    <span className="bg-primary text-on-primary px-2 py-0.5 font-bold rounded-xs">
                      {p.pass}
                    </span>
                    <span className="text-secondary">{p.scope}</span>
                  </div>
                  <h3 className="font-display-serif text-[20px] font-semibold text-on-surface leading-snug">
                    {p.title}
                  </h3>
                  <p className="font-body-prose text-[13px] text-on-surface-variant leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <div className="mt-4 bg-surface-container-low p-2.5 rounded flex flex-col gap-0.5 font-ui-label text-[11px]">
                  <span className="text-on-surface font-semibold">{p.metricLabel}</span>
                  <span className="text-on-surface-variant">{p.metricText}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Ingest Pipeline Visualization */}
          <div className="w-full bg-surface-container-highest p-5 rounded border border-outline-variant/30 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-ui-label text-[11px] uppercase tracking-wider text-primary font-bold">
                Harvest Processing Funnel &amp; Discard Yields
              </span>
              <span className="font-archival-mono text-[11px] text-secondary">
                SAMPLING RESOLUTION: 400 DPI MASTER
              </span>
            </div>

            <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-3">
              {[
                {
                  label: 'Initial Raw Scrapes',
                  value: '41,200',
                  pct: '100%',
                  barClass: 'bg-secondary',
                  note: '100% of candidate search hits',
                },
                {
                  label: 'OCR Lexicon Filtered',
                  value: '8,430',
                  pct: '20.4%',
                  barClass: 'bg-primary/70',
                  note: 'Keyword matched + fuzzy threshold',
                },
                {
                  label: 'Corpus Inclusion Target',
                  value: '2,265',
                  pct: '5.5%',
                  barClass: 'bg-primary',
                  note: 'Full TEI-XML structured ingest',
                },
                {
                  label: 'Manual Facsimile Proofed',
                  value: '1,945',
                  pct: '4.7%',
                  barClass: 'bg-on-tertiary-container',
                  note: 'Direct microform reel collation',
                },
              ].map((step) => (
                <div
                  key={step.label}
                  className="bg-surface p-3 rounded border border-outline-variant/25"
                >
                  <div className="flex justify-between items-baseline mb-1.5">
                    <span className="font-ui-label text-[11px] text-secondary">{step.label}</span>
                    <span className="font-display-serif text-[20px] text-on-surface font-semibold tabular-nums">
                      {step.value}
                    </span>
                  </div>
                  <div className="w-full bg-surface-variant h-1.5 rounded overflow-hidden">
                    <div className={`${step.barClass} h-full`} style={{ width: step.pct }} />
                  </div>
                  <span className="font-ui-label text-[10px] text-on-surface-variant mt-1.5 inline-block">
                    {step.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Methodological Ethics & Verbatim Mark Taxonomy */}
      <section className="w-full bg-surface py-12">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-primary font-ui-label text-[11px] uppercase font-semibold">
                  <span className="material-symbols-outlined text-[18px]">psychology_alt</span>
                  <span>Historiographical Critique</span>
                </div>
                <h2 className="font-display-serif text-[32px] text-on-surface">
                  Methodological Ethics &amp; Historiographical Hedges
                </h2>
              </div>

              <div className="flex flex-col gap-4 text-on-surface font-body-prose text-[16px] leading-relaxed">
                <h3 className="font-display-serif text-[21px] font-semibold text-primary">
                  1. Addressing Archival Silence: Geechee/Gullah Autonomy
                </h3>
                <p>
                  A major vulnerability of computational broadsheet mining is the conflation of
                  textual frequency with social reality. Coastal Lowcountry traditions—specifically
                  Sea Island Geechee and Gullah vernacular spirituality, herbal root doctors, and
                  private praise-house ring shouts—almost never appeared in municipal Black
                  newspapers under positive or neutral terms.
                </p>
                <div className="bg-surface-container-low p-4 rounded border border-outline-variant/25 text-[14px] text-on-surface-variant">
                  <strong className="text-on-surface font-semibold block mb-1">
                    Archival Silence Diagnostic:
                  </strong>
                  When vernacular traditions pierced public record, it was almost exclusively through
                  coercive external encounters: police raid dockets, municipal vagrancy or
                  fortune-telling prosecutions, or sensationalized front-page court proceedings.
                  Uncritical quantitative counts of the terms “Voodoo” or “Conjure” produce a
                  radically distorted picture of criminal pathology rather than everyday domestic
                  ritual and health protection.
                </div>

                <h3 className="font-display-serif text-[21px] font-semibold text-primary pt-2">
                  2. The Double-Standard Analytic Framework
                </h3>
                <p>
                  Our analytical framework formally documents the financial tension that structured
                  Southern Black newspaper production: the sharp paradox between moralizing civic
                  editorials and classified advertisement revenue.
                </p>
                <p>
                  While publisher editorials routinely decried “superstitious swindlers” as
                  impediments to civic respectability and racial uplift, the back pages of the
                  self-same editions were heavily underwritten by mail-order spiritualists, Lucky
                  Curio merchants, and seven-day candle apothecaries operating out of Chicago, New
                  Orleans, and Atlanta. Our research methodology treats the broadsheet not as a
                  single monolithic voice, but as a site of sharp internal capital-versus-ideology
                  contention.
                </p>
              </div>
            </div>

            {/* Right Column: Verbatim Mark Taxonomy */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-surface-container-high p-6 rounded border border-outline-variant/30 shadow-xs flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-outline-variant/40 pb-2">
                  <span className="font-ui-label text-[11px] uppercase tracking-wider text-primary font-bold">
                    Verbatim Mark Taxonomy
                  </span>
                  <span className="font-ui-label text-[10px] text-secondary">TEI APPARATUS</span>
                </div>
                <p className="font-body-prose text-[14px] text-on-surface-variant">
                  Every textual transcription and concordance extract within the SPAR monograph
                  contains standardized brackets denoting provenance fidelity:
                </p>

                <div className="flex flex-col gap-3">
                  <div className="bg-surface p-3.5 rounded border border-outline-variant/25 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-archival-mono text-[11px] font-bold bg-primary text-on-primary px-1.5 py-0.5 rounded-xs">
                        [image]
                      </span>
                      <span className="font-ui-label text-[11px] font-semibold text-on-surface">
                        Direct Visual Microfilm Inspection
                      </span>
                    </div>
                    <p className="font-body-prose text-[13px] text-on-surface-variant">
                      Text was directly verified by an editorial researcher inspecting
                      high-resolution photographic negative or digitized scan. Zero optical
                      distortion uncorrected.
                    </p>
                  </div>

                  <div className="bg-surface p-3.5 rounded border border-outline-variant/25 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-archival-mono text-[11px] font-bold bg-tertiary-container text-on-tertiary-container px-1.5 py-0.5 rounded-xs">
                        [OCR]
                      </span>
                      <span className="font-ui-label text-[11px] font-semibold text-on-surface">
                        Uncorrected Machine Extraction
                      </span>
                    </div>
                    <p className="font-body-prose text-[13px] text-on-surface-variant">
                      Automated Abbyy FineReader / Tesseract extraction. Character confidence
                      &lt;88%. Should be treated with scholarly caution, particularly regarding
                      proper names and numeric prices.
                    </p>
                  </div>

                  <div className="bg-surface p-3.5 rounded border border-outline-variant/25 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-archival-mono text-[11px] font-bold bg-surface-variant text-on-surface px-1.5 py-0.5 rounded-xs">
                        [earlier]
                      </span>
                      <span className="font-ui-label text-[11px] font-semibold text-on-surface">
                        Secondary Archival Cross-Reference
                      </span>
                    </div>
                    <p className="font-body-prose text-[13px] text-on-surface-variant">
                      Derived from earlier twentieth-century WPA Federal Writers’ Project indices,
                      card catalogs, or secondary bibliographies where primary photographic negatives
                      remain unlocated.
                    </p>
                  </div>
                </div>

                <div className="bg-primary/5 p-3.5 rounded border border-primary/15 flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-primary font-ui-label text-[11px] uppercase font-bold">
                    <span className="material-symbols-outlined text-[16px]">balance</span>
                    <span>Analytical Heuristic</span>
                  </div>
                  <p className="font-body-prose text-[13px] text-on-surface italic">
                    “Do not mistake editorial castigation for popular absence. Read the classifieds
                    to gauge the community’s lived spiritual market; read the editorial column to
                    observe the anxieties of its emergent bourgeois leadership.”
                  </p>
                  <span className="font-ui-label text-[10px] uppercase tracking-wider text-secondary">
                    — Research Protocol Memo, §3.4
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Archival Accession Ledger */}
      <section className="w-full bg-surface-container py-12 border-y border-outline-variant/25">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1 max-w-2xl">
              <div className="flex items-center gap-2 text-primary font-ui-label text-[11px] uppercase font-semibold">
                <span className="material-symbols-outlined text-[18px]">table_chart</span>
                <span>Repository Holdings &amp; Microfilm Registry</span>
              </div>
              <h2 className="font-display-serif text-[32px] text-on-surface">
                Archival Accession Ledger (1876–1977)
              </h2>
              <p className="font-body-prose text-[14px] text-on-surface-variant">
                Master bibliographic concordance registering primary holding institutions, physical
                microform reel barcodes, digital resolution standards, and open licensing
                parameters.
              </p>
            </div>

            <span className="bg-surface-container-high px-3 py-1.5 rounded font-ui-label text-[11px] text-on-surface uppercase tracking-wider font-medium self-start md:self-auto">
              6 Primary Broadsheet Serials Indexed
            </span>
          </div>

          <div className="w-full overflow-x-auto bg-surface rounded border border-outline-variant/30 shadow-xs">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="bg-surface-container-high text-on-surface font-ui-label text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4 font-bold">Serial Masthead</th>
                  <th className="py-3 px-4 font-bold">Temporal Run</th>
                  <th className="py-3 px-4 font-bold">Custodial Repository</th>
                  <th className="py-3 px-4 font-bold">Reel ID / Accession</th>
                  <th className="py-3 px-4 font-bold">FADGI Spec</th>
                  <th className="py-3 px-4 font-bold">Rights / License</th>
                </tr>
              </thead>
              <tbody className="font-body-prose text-[14px] text-on-surface divide-y divide-outline-variant/25">
                {ACCESSION_LEDGER.map((row) => (
                  <tr key={row.masthead} className="hover:bg-surface-container-low transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-display-serif text-[18px] text-primary font-medium">
                        {row.masthead}
                      </div>
                      <div className="text-secondary font-ui-label text-[11px]">{row.subhead}</div>
                    </td>
                    <td className="py-3 px-4 font-archival-mono text-[12px] tabular-nums">
                      {row.temporalRun}
                    </td>
                    <td className="py-3 px-4">{row.repository}</td>
                    <td className="py-3 px-4 font-archival-mono text-[12px] text-secondary">
                      {row.reelId}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-primary font-semibold font-ui-label text-[11px]">
                        <span className="material-symbols-outlined text-[14px]">star</span>
                        {row.fadgiSpec}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-surface-variant px-2 py-0.5 rounded font-ui-label text-[11px] text-on-surface whitespace-nowrap">
                        {row.license}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 4: Data Export & API Downloads */}
      <section className="w-full bg-surface py-12">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 flex flex-col gap-7">
          <div className="flex flex-col gap-1 max-w-3xl">
            <div className="flex items-center gap-2 text-primary font-ui-label text-[11px] uppercase font-semibold">
              <span className="material-symbols-outlined text-[18px]">download_for_offline</span>
              <span>Open Science &amp; Replication Apparatus</span>
            </div>
            <h2 className="font-display-serif text-[32px] text-on-surface">
              Dataset Downloads &amp; Computational Artifacts
            </h2>
            <p className="font-body-prose text-[16px] text-on-surface-variant">
              Pursuant to our open scholarly mandate, all primary corpora indices, concordance
              files, and clean research logs are available for non-commercial computational analysis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DATASET_ARTIFACTS.map((ds) => (
              <div
                key={ds.id}
                className="bg-surface-container-low p-5 rounded border border-outline-variant/30 shadow-xs flex flex-col justify-between hover:shadow-sm transition-shadow"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-archival-mono text-[10px] font-semibold bg-surface-variant px-2 py-0.5 rounded text-on-surface">
                      {ds.badge}
                    </span>
                    <span className="font-archival-mono text-[11px] text-secondary">{ds.size}</span>
                  </div>
                  <h3 className="font-archival-mono text-[18px] text-on-surface font-semibold">
                    {ds.filename}
                  </h3>
                  <p className="font-body-prose text-[13px] text-on-surface-variant leading-relaxed">
                    {ds.description}
                  </p>
                  <div className="font-archival-mono text-[11px] text-secondary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">terminal</span>
                    <span>{ds.sha}</span>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadDataset(ds.filename, ds.sampleContent, ds.downloadExt)
                    }
                    className="flex-1 bg-primary text-on-primary hover:bg-primary-container transition-colors py-2 px-3 rounded font-ui-label text-[11px] uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">file_download</span>
                    <span>{ds.downloadLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedDatasetId(ds.id)}
                    title={ds.inspectTitle}
                    aria-label={ds.inspectTitle}
                    className="bg-surface-variant text-on-surface hover:bg-surface-dim transition-colors p-2 rounded flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-[18px]">code</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bibliographic Citation Box */}
          <div className="w-full bg-surface-container-high p-6 rounded border border-outline-variant/30 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-ui-label text-[11px] uppercase tracking-wider text-primary font-bold">
                Suggested Academic Citation (Chicago 17th / BibTeX)
              </span>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="text-primary hover:text-primary-container font-ui-label text-[11px] uppercase font-semibold flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">
                  {copiedCitation ? 'check' : 'content_copy'}
                </span>
                <span>{copiedCitation ? 'Copied to Clipboard!' : 'Copy Citation'}</span>
              </button>
            </div>
            <div className="font-archival-mono text-[13px] bg-surface p-4 rounded border border-outline-variant/25 text-on-surface overflow-x-auto leading-relaxed select-all">
              {citationText}
            </div>
          </div>
        </div>
      </section>

      {/* Dataset Schema Preview Modal */}
      {inspectedDataset && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setInspectedDatasetId(null)}
        >
          <div
            className="w-full max-w-2xl bg-surface rounded-lg shadow-2xl border border-outline-variant/40 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={inspectedDataset.inspectTitle}
          >
            <div className="px-5 py-3.5 bg-surface-container-high border-b border-outline-variant/40 flex items-center justify-between">
              <span className="font-ui-label text-[12px] uppercase tracking-wider font-bold text-primary">
                {inspectedDataset.inspectTitle} · {inspectedDataset.filename}
              </span>
              <button
                type="button"
                onClick={() => setInspectedDatasetId(null)}
                className="p-1 rounded hover:bg-surface-variant text-on-surface"
                aria-label="Close schema preview"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-5">
              <pre className="bg-surface-container-low p-4 rounded border border-outline-variant/30 font-archival-mono text-[12px] text-on-surface overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {inspectedDataset.sampleContent}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
