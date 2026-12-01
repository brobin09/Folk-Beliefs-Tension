import React, { useEffect, useMemo, useState } from 'react';
import {
  MONOGRAPH_CITATIONS,
  SCHOLAR_IMPRINT_URL,
} from '../data/archivalData';
import { BookmarkItem, PageId } from '../types';
import { ArchivalImage } from '../components/ArchivalImage';

interface MonographViewProps {
  onNavigate: (page: PageId, targetId?: string) => void;
  bookmarks: BookmarkItem[];
  onToggleBookmark: (item: BookmarkItem) => void;
}

const WAVEFORM_HEIGHTS = [
  12, 20, 28, 16, 10, 24, 20, 14, 28, 18, 10, 24, 20, 28, 12, 24, 16, 20, 10, 24, 18, 26, 14, 22,
];

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const MonographView: React.FC<MonographViewProps> = ({
  onNavigate,
  bookmarks,
  onToggleBookmark,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(258); // 04:18
  const totalDurationSeconds = 28 * 60 + 14; // 28:14
  const [paperFilter, setPaperFilter] = useState<string>('ALL');
  const [citationSearch, setCitationSearch] = useState('');
  const [highlightedCite, setHighlightedCite] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => (prev >= totalDurationSeconds ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalDurationSeconds]);

  const filteredCitations = useMemo(() => {
    const q = citationSearch.trim().toLowerCase();
    return MONOGRAPH_CITATIONS.filter((row) => {
      const matchesPaper = paperFilter === 'ALL' || row.paper === paperFilter;
      const matchesQuery =
        !q ||
        row.dateRef.toLowerCase().includes(q) ||
        row.paper.toLowerCase().includes(q) ||
        row.domain.toLowerCase().includes(q) ||
        row.finding.toLowerCase().includes(q) ||
        row.mark.toLowerCase().includes(q);
      return matchesPaper && matchesQuery;
    });
  }, [paperFilter, citationSearch]);

  const jumpToFootnote = (citeId: string) => {
    setHighlightedCite(citeId);
    const el = document.getElementById(citeId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => setHighlightedCite(null), 2400);
  };

  const progressRatio = elapsedSeconds / totalDurationSeconds;

  const isBookmarked = (id: string) => bookmarks.some((b) => b.id === id);

  return (
    <div className="flex flex-col w-full">
      {/* Sticky Monograph Micro-Bar */}
      <aside className="sticky top-20 z-30 w-full bg-surface-container-high/95 backdrop-blur-md px-5 md:px-10 lg:px-16 py-2 shadow-xs border-b border-outline-variant/25 flex items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-ui-label text-[10px] uppercase tracking-widest text-primary font-bold hidden sm:inline whitespace-nowrap">
            Monograph Dossier No. 14
          </span>
          <span className="hidden sm:inline text-outline text-[10px]">·</span>
          <span className="font-display-serif text-[15px] truncate font-medium text-on-surface">
            Between the Pulpit and the Ledger
          </span>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 text-on-surface-variant font-ui-label text-[11px]">
            <span className="material-symbols-outlined text-[16px] text-primary">auto_stories</span>
            <span>22 min read · 43 Primary Citations</span>
          </div>
          <a
            href="#citations"
            className="bg-primary text-on-primary font-ui-label text-[11px] uppercase tracking-wider px-3 py-1 rounded hover:bg-primary-container transition-colors shadow-xs whitespace-nowrap"
          >
            Citation Index (43)
          </a>
        </div>
      </aside>

      <article className="w-full max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 py-10">
        {/* Hero / Grand Monograph Header */}
        <header className="w-full flex flex-col mb-12">
          <div className="flex flex-wrap items-center gap-2 mb-3 font-ui-label text-[11px] uppercase tracking-widest">
            <span className="text-tertiary-container font-semibold">Archival Monograph</span>
            <span className="text-outline" aria-hidden="true">·</span>
            <span className="text-on-surface-variant">Digital Humanities Monograph Series No. 14</span>
            <span className="text-outline" aria-hidden="true">·</span>
            <span className="text-primary font-semibold">Historic Southern Black Broadsheets</span>
          </div>

          <h1 className="font-display-serif text-[36px] sm:text-[46px] lg:text-[56px] text-primary tracking-tight max-w-5xl mb-5 leading-[1.08] [text-wrap:balance]">
            Between the Pulpit and the Ledger: Folk Belief, Healing, and Commerce (1880–1977)
          </h1>

          <p className="font-display-serif text-[20px] sm:text-[24px] text-on-surface-variant max-w-4xl font-normal leading-relaxed mb-7">
            How the <em className="italic">Savannah Tribune</em>,{' '}
            <em className="italic">Atlanta Daily World</em>,{' '}
            <em className="italic">Richmond Planet</em>, and{' '}
            <em className="italic">Carolina Times</em> wrestled with root doctors, lucky charms,
            spiritualists, and the commercial pressures of the Black public sphere.
          </p>

          {/* Scholarly Metadata Deck */}
          <div className="w-full bg-surface-container-low p-5 rounded border border-outline-variant/30 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-4 items-center mb-5">
            <div className="md:col-span-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-display-serif text-[20px] font-semibold shrink-0">
                V
              </div>
              <div className="flex flex-col">
                <span className="font-ui-label text-[13px] font-bold text-on-surface">
                  Dr. Marcus Vance
                </span>
                <span className="font-body-prose text-[13px] text-on-surface-variant">
                  &amp; The Historical Press Collaborative
                </span>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col justify-center">
              <span className="font-ui-label text-[10px] uppercase tracking-wider text-secondary font-semibold">
                Archival Provenance
              </span>
              <span className="font-body-prose text-[14px] text-on-surface">
                Chronicling America (LOC) &amp; DigitalNC Historical Repositories
              </span>
              <span className="font-ui-label text-[11px] text-on-surface-variant">
                OCR Validated · Dual Transcription Verifications ([image] / [OCR])
              </span>
            </div>

            <div className="md:col-span-3 flex md:justify-end items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded bg-surface text-on-surface font-ui-label text-[11px] uppercase tracking-wider hover:bg-surface-container-high transition-colors border border-outline-variant/40 flex items-center gap-1.5 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]">print</span>
                <span>Offprint PDF</span>
              </button>
              <a
                href="#docket"
                className="px-4 py-2 rounded bg-primary text-on-primary font-ui-label text-[11px] uppercase tracking-wider hover:bg-primary-container transition-colors shadow-xs flex items-center gap-1.5 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]">folder_open</span>
                <span>Dossier</span>
              </a>
            </div>
          </div>

          {/* Curated Narration Player Widget */}
          <div className="w-full bg-surface-container p-4 rounded border border-outline-variant/30 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4 no-print">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <button
                type="button"
                aria-label={isPlaying ? 'Pause Narration' : 'Play Narration'}
                onClick={() => setIsPlaying((p) => !p)}
                className={`w-12 h-12 rounded-full text-on-primary flex items-center justify-center transition-transform active:scale-95 shadow-sm shrink-0 ${
                  isPlaying ? 'bg-primary-container' : 'bg-primary hover:bg-primary-container'
                }`}
              >
                <span className="material-symbols-outlined text-[28px]">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2 font-ui-label text-[10px]">
                  <span className="uppercase font-bold text-primary tracking-widest">
                    Audio Monograph
                  </span>
                  <span className="text-outline">·</span>
                  <span className="text-on-surface-variant font-medium">
                    Narrated by Dr. Althea Dunwoody (28:14)
                  </span>
                </div>
                <span className="font-display-serif text-[16px] text-on-surface font-medium truncate">
                  Full Critical Reading &amp; Primary Clippings Analysis
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-1/2">
              <div
                className="flex-1 flex items-end gap-1 h-9 bg-surface px-2.5 py-1.5 rounded border border-outline-variant/25 overflow-hidden"
                role="slider"
                aria-label="Audio playback progress"
                aria-valuemin={0}
                aria-valuemax={totalDurationSeconds}
                aria-valuenow={elapsedSeconds}
              >
                {WAVEFORM_HEIGHTS.map((h, idx) => {
                  const barRatio = idx / WAVEFORM_HEIGHTS.length;
                  const played = barRatio <= progressRatio;
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Seek to ${Math.round(barRatio * 100)}%`}
                      onClick={() =>
                        setElapsedSeconds(Math.round(barRatio * totalDurationSeconds))
                      }
                      style={{ height: `${h}px` }}
                      className={`flex-1 rounded-full transition-colors ${
                        played ? 'bg-primary' : 'bg-primary/25 hover:bg-primary/50'
                      }`}
                    />
                  );
                })}
              </div>
              <div className="text-right shrink-0">
                <span className="font-archival-mono text-[12px] text-on-surface font-semibold tabular-nums">
                  {formatTime(elapsedSeconds)} / 28:14
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Asymmetrical 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Primary Editorial Narrative Spine (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col space-y-12">
            {/* Opening Proem & Central Thesis */}
            <section className="flex flex-col space-y-5">
              <p className="font-body-prose text-[19px] text-on-surface leading-[1.85] first-letter:float-left first-letter:text-[72px] first-letter:leading-[60px] first-letter:font-display-serif first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:pt-1">
                The historical Black press in the American South did not simply dismiss folk belief
                as the superstitious lingering of a plantation past. Contrary to the neat narratives
                of middle-class respectability politics that dominated twentieth-century
                retrospective accounts, the quarrel over conjure, root doctoring, and prophetic
                clairvoyance ran along at least five interlocking fault lines across nine decades of
                serial print: who profited from it (including the newspapers themselves), what it
                cost the sick in preventable mortality, what separated genuine charismatic spiritual
                gifts from predatory commercial rackets, who actually believed, and whether conjure
                constituted an embarrassing relic of chattel enslavement or a tenacious, surviving
                ancestral inheritance.
              </p>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                From the reconstruction-era docks of Savannah, Georgia, to the teeming rail
                corridors of Atlanta and the pulpits of Richmond, Virginia, Black editors found
                themselves caught in an agonizing double-bind. Even as front-page editorials
                excoriated the “voodoo charlatan” as a parasite feeding upon the vulnerable, the back
                pages—and the classified ledgers upon which the financial solvency of the independent
                press precariously rested—were teeming with paid broadsheet notices for lodestones,
                lucky parchment seals, anointed prayer handkerchiefs, and psychic prognosticators.
              </p>

              {/* The Five Fault Lines Bento Panel */}
              <div className="bg-surface-container p-6 rounded border border-outline-variant/30 shadow-xs my-2">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-outline-variant/30">
                  <span className="font-ui-label text-[12px] uppercase tracking-wider text-primary font-bold">
                    The Five Diagnostic Fault Lines of the Broadsheet Press
                  </span>
                  <span className="font-archival-mono text-[11px] text-on-surface-variant tabular-nums">
                    1880–1977
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-surface p-3.5 rounded border border-outline-variant/25">
                    <span className="font-ui-label text-[11px] font-bold text-primary block mb-1">
                      I. Commercial Complicity
                    </span>
                    <p className="font-body-prose text-[14px] text-on-surface-variant">
                      Survival revenue from mail-order charms vs. moral editorial legitimacy.
                    </p>
                  </div>
                  <div className="bg-surface p-3.5 rounded border border-outline-variant/25">
                    <span className="font-ui-label text-[11px] font-bold text-primary block mb-1">
                      II. The Jim Crow Sickroom
                    </span>
                    <p className="font-body-prose text-[14px] text-on-surface-variant">
                      Exclusion from segregated hospitals driving reliance on conjure and roots.
                    </p>
                  </div>
                  <div className="bg-surface p-3.5 rounded border border-outline-variant/25">
                    <span className="font-ui-label text-[11px] font-bold text-primary block mb-1">
                      III. Prophecy vs. Racket
                    </span>
                    <p className="font-body-prose text-[14px] text-on-surface-variant">
                      Theological debates dividing apostolic gifts (1 Cor 12) from commercial
                      mediumship.
                    </p>
                  </div>
                  <div className="bg-surface p-3.5 rounded border border-outline-variant/25">
                    <span className="font-ui-label text-[11px] font-bold text-primary block mb-1">
                      IV. Class &amp; Credulity
                    </span>
                    <p className="font-body-prose text-[14px] text-on-surface-variant">
                      The persistent patronage of conjure by the educated elite and white clientele.
                    </p>
                  </div>
                </div>
                <div className="mt-3 bg-surface p-3.5 rounded border border-outline-variant/25">
                  <span className="font-ui-label text-[11px] font-bold text-primary block mb-1">
                    V. Cultural Reclamation
                  </span>
                  <p className="font-body-prose text-[14px] text-on-surface-variant">
                    The epistemological shift from Victorian shame to Black Power and African
                    cosmological continuity.
                  </p>
                </div>
              </div>
            </section>

            {/* Chapter I */}
            <section className="flex flex-col space-y-5" id="chapter-1">
              <div className="flex items-center gap-2 font-ui-label text-[11px] uppercase tracking-widest">
                <span className="text-primary font-bold">Chapter I</span>
                <span className="text-outline">—</span>
                <span className="text-on-surface-variant">The Advertising Paradox</span>
              </div>
              <h2 className="font-display-serif text-[30px] text-on-surface font-semibold tracking-tight leading-snug">
                The Sharpest Line in the Ledger: Survival, Moral Uplift, and the Mail-Order Occult
              </h2>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                In 1886, the <em className="italic">Savannah Tribune</em>—an essential beacon of
                southern Black journalism founded by Louis M. Pleasant and John H. Deveaux—began
                carrying commercial placements for the “Queen and Star Fortune Teller” residing at
                No. 60 Price Street. The practitioner promised lucky policy numbers, the
                reconciliation of estranged spouses, and physical healing “as a gift directly
                delivered from the Almighty.” Over the subsequent four decades, the paper maintained
                a relentless editorial stance against what Deveaux characterized as the “shameful
                degradation of root work.”
              </p>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                Yet, in a striking dissonance that came to define early Black press entrepreneurship,
                on July 26, 1923, the <em className="italic">Tribune</em> ran an editorial
                celebrating “the passing of lucky charm and fortune teller ads as exploiting the
                race”
                <button
                  type="button"
                  onClick={() => jumpToFootnote('cite-1')}
                  className="text-primary font-bold ml-0.5 align-super text-[12px] hover:underline"
                >
                  [1]
                </button>
                —only for archival forensic scanning to uncover that Madam Sarah, a self-styled East
                Indian Clairvoyant and Palmist, recurred continuously across twenty-three subsequent
                issues through late 1926.
              </p>

              {/* Archival Contrast Card */}
              <div className="bg-surface-container-low p-5 rounded border border-outline-variant/30 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-outline-variant/30">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      splitscreen
                    </span>
                    <span className="font-ui-label text-[12px] uppercase tracking-wider text-on-surface font-bold">
                      Archival Contrast: The Double Standard of the Broadsheet
                    </span>
                  </div>
                  <span className="font-archival-mono text-[11px] text-on-surface-variant uppercase">
                    Savannah Tribune · July 1923
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-surface p-4 rounded border border-outline-variant/25 flex flex-col justify-between">
                    <div>
                      <span className="font-ui-label text-[10px] uppercase tracking-widest text-primary font-semibold block mb-1">
                        Page 6: Editorial Column
                      </span>
                      <h4 className="font-display-serif text-[18px] text-on-surface font-semibold mb-2">
                        “The Disgrace of the Charlatan”
                      </h4>
                      <p className="font-body-prose text-[14px] text-on-surface-variant italic mb-3 leading-relaxed">
                        “Every self-respecting Negro must blush with indignation at the brazen frauds
                        who set up shop in our alleys with roots and lodestones, stripping our
                        hard-working laborers of their meager weekly earnings under the guise of
                        supernatural intervention. We must eradicate this cancer.”
                      </p>
                    </div>
                    <div className="bg-surface-container-high px-2.5 py-1.5 rounded text-on-surface-variant font-archival-mono text-[11px]">
                      Origin: LOC Reel #1094 · Verified [image]
                    </div>
                  </div>

                  <div className="bg-surface p-4 rounded border border-outline-variant/25 flex flex-col justify-between">
                    <div>
                      <span className="font-ui-label text-[10px] uppercase tracking-widest text-tertiary-container font-semibold block mb-1">
                        Page 2: Commercial Ledger
                      </span>
                      <h4 className="font-display-serif text-[18px] text-on-surface font-semibold mb-2">
                        “MADAM SARAH — PALMISTRY &amp; HEALING”
                      </h4>
                      <p className="font-archival-mono text-[12px] text-on-surface-variant leading-relaxed mb-3">
                        “Brings love, restores lost affection, conquers court troubles. Guarantees
                        lucky numbers for the policy wheel. High-grade lodestone bags shipped
                        discretely anywhere in Georgia. 50 cents mail order.”
                      </p>
                    </div>
                    <div className="bg-surface-container-high px-2.5 py-1.5 rounded text-on-surface-variant font-archival-mono text-[11px]">
                      23 Consecutive Re-runs · Verified [OCR]
                    </div>
                  </div>
                </div>
              </div>

              <blockquote className="bg-surface-container p-6 rounded border-y border-outline-variant/40 my-2">
                <p className="font-display-serif text-[22px] text-primary italic mb-3 leading-relaxed">
                  “We have given space to soothsayers under public demand and as a medium of
                  revenue... readers must decide whether our columns remain open or slam shut.”
                </p>
                <cite className="font-ui-label text-[12px] uppercase tracking-wider text-on-surface-variant not-italic font-bold block">
                  — Atlanta Daily World Editorial, “Mister John Q. Public” (January 27, 1948)
                </cite>
              </blockquote>

              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                The climax of this editorial agony occurred on January 27, 1948, when the{' '}
                <em className="italic">Atlanta Daily World</em>—the sole Black daily in the United
                States—published an extraordinary editorial titled “Mister John Q. Public.” Facing an
                intensifying police crackdown on fortune tellers following the death of Alma Clark,
                the paper openly confessed to its readership that advertisements from “Spiritual
                Advisers, Divine Healers, and Voodoo Doctors” constituted a foundational pillar of
                its advertising ledger. The editor laid bare the structural vulnerability of
                independent Black print capitalism: without white corporate ad budgets, could the
                paper afford its own high-minded moral hygiene?
              </p>
            </section>

            {/* Chapter II */}
            <section className="flex flex-col space-y-5" id="chapter-2">
              <div className="flex items-center gap-2 font-ui-label text-[11px] uppercase tracking-widest">
                <span className="text-primary font-bold">Chapter II</span>
                <span className="text-outline">—</span>
                <span className="text-on-surface-variant">Public Health Crisis</span>
              </div>
              <h2 className="font-display-serif text-[30px] text-on-surface font-semibold tracking-tight leading-snug">
                The Battle for the Sickroom: Root Doctors, Preventable Death, and Segregated Clinics
              </h2>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                The struggle against conjure was never an abstract theoretical dispute over
                metaphysics; it was waged over the dying bodies of Black laborers excluded from
                Southern medical institutions. In the 1893 editorial welcoming the establishment of
                a state Negro Medical Association, the <em className="italic">Savannah Tribune</em>{' '}
                confessed with acute mortification that “some intelligent people prefer the ‘root
                man’ to the trained physician.”
                <button
                  type="button"
                  onClick={() => jumpToFootnote('cite-2')}
                  className="text-primary font-bold ml-0.5 align-super text-[12px] hover:underline"
                >
                  [2]
                </button>{' '}
                By 1915, a prominent Chatham County physician cited in the broadsheet estimated that
                quack root remedies, cobweb-and-lard dressings, and conjuration delays accounted for
                more than one hundred preventable Black deaths annually in Savannah alone.
              </p>

              <div className="bg-surface-container p-5 rounded border border-outline-variant/30 shadow-xs">
                <h3 className="font-display-serif text-[20px] font-semibold text-on-surface mb-1">
                  Folk Diagnostics vs. The Jim Crow Healthcare Barrier
                </h3>
                <p className="font-body-prose text-[14px] text-on-surface-variant mb-4">
                  Archival case studies from Beaufort County, South Carolina, and the Georgia Sea
                  Islands (1920–1941).
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-surface p-4 rounded border border-outline-variant/25">
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      <span className="material-symbols-outlined text-[18px]">healing</span>
                      <span className="font-ui-label text-[11px] uppercase tracking-wider font-bold">
                        Lowcountry Root Medicine
                      </span>
                    </div>
                    <ul className="font-body-prose text-[14px] text-on-surface-variant space-y-2 list-disc list-inside">
                      <li>
                        <strong>Active Agents:</strong> Asafetida bags worn around neck to ward off
                        consumption; kerosene and sugar syrups for pleurisy; snake-skin bands for
                        joint palsy.
                      </li>
                      <li>
                        <strong>Social Dimension:</strong> Administered by trusted kin network
                        without humiliation, racial degradation, or debt.
                      </li>
                      <li>
                        <strong>Fatality Profile:</strong> Severe delays in reporting tuberculosis,
                        septicemia from puncture wounds, and diabetic gangrene.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-surface p-4 rounded border border-outline-variant/25">
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      <span className="material-symbols-outlined text-[18px]">local_hospital</span>
                      <span className="font-ui-label text-[11px] uppercase tracking-wider font-bold">
                        The Municipal Sanitarium Reality
                      </span>
                    </div>
                    <ul className="font-body-prose text-[14px] text-on-surface-variant space-y-2 list-disc list-inside">
                      <li>
                        <strong>Institutional Barrier:</strong> Complete exclusion from municipal
                        charity beds; basement segregation wards lacking isolation chambers.
                      </li>
                      <li>
                        <strong>Surveillance &amp; Fear:</strong> County health authorities viewed
                        as carceral agents; dread of dying isolated from home communities.
                      </li>
                      <li>
                        <strong>Nurse Blanch Sowell’s 1940 Report:</strong> TB patients routinely
                        discharged early or vanishing into the Lowcountry pines after visits from
                        itinerant practitioners.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                In 1941, Gammon Theological Seminary prize essayist Terry J. Hurley published his
                landmark study, “Belief in Voodoo Impedes TB Work,” serialized in the{' '}
                <em className="italic">Palmetto Leader</em>.
                <button
                  type="button"
                  onClick={() => jumpToFootnote('cite-3')}
                  className="text-primary font-bold ml-0.5 align-super text-[12px] hover:underline"
                >
                  [3]
                </button>{' '}
                Hurley demonstrated that conjure was not an artifact of illiterate sharecroppers
                alone. He cited the tragic case of an educated municipal social worker who, while
                publicly distributing public health pamphlets on sputum disposal, privately paid
                three weeks’ salary to a root worker in order to lift a “live reptile hex” believed
                to have taken lodge inside her lungs.
              </p>
            </section>

            {/* Chapter III */}
            <section className="flex flex-col space-y-5" id="chapter-3">
              <div className="flex items-center gap-2 font-ui-label text-[11px] uppercase tracking-widest">
                <span className="text-primary font-bold">Chapter III</span>
                <span className="text-outline">—</span>
                <span className="text-on-surface-variant">Forensic Investigation</span>
              </div>
              <h2 className="font-display-serif text-[30px] text-on-surface font-semibold tracking-tight leading-snug">
                The 1948 Atlanta Campaign: Death, Detectives, and Recorder’s Court
              </h2>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                The high-water mark of investigative crusade occurred throughout the bitter winter
                of 1948 in Atlanta. Following the death of thirty-nine-year-old Alma Clark—who had
                abandoned insulin therapy in favor of ritual bath concoctions—the{' '}
                <em className="italic">Atlanta Daily World</em> orchestrated an unprecedented public
                campaign against unauthorized practitioners.
              </p>

              {/* Court Docket Timeline */}
              <div
                className="bg-surface-container-low p-5 rounded border border-outline-variant/30 shadow-sm"
                id="docket"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-outline-variant/30">
                  <div>
                    <span className="font-ui-label text-[10px] uppercase tracking-widest text-primary font-bold block">
                      Archival Dossier
                    </span>
                    <h3 className="font-display-serif text-[20px] font-semibold text-on-surface">
                      The Ford &amp; Crockett Recorder’s Court Docket (1948)
                    </h3>
                  </div>
                  <span className="bg-primary-container text-on-primary font-archival-mono text-[11px] px-2.5 py-0.5 rounded uppercase">
                    Case #48-C-9912
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="bg-surface p-4 rounded border border-outline-variant/25">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-ui-label text-[13px] font-bold text-primary">
                        Jan 21, 1948 — The Arraignment of “Dr.” James Ford
                      </span>
                      <span className="font-archival-mono text-[11px] text-on-surface-variant">
                        Fulton County Recorder’s Court
                      </span>
                    </div>
                    <p className="font-body-prose text-[14px] text-on-surface-variant mb-2">
                      Detectives place physical evidence on the judge’s bench: red flannel mojo
                      bags, dried John the Conqueror roots, amber tinctures, and a pair of discarded
                      dental plates. Witness Eddie Varner testifies he paid $10 for “goofer dust”
                      to treat arthritic swelling.
                    </p>
                    <div className="bg-surface-container px-2.5 py-1 rounded font-archival-mono text-[11px] text-on-surface-variant">
                      Source: Atlanta Daily World, Jan 22, 1948, p. 1 [Image verified via LOC
                      microform]
                    </div>
                  </div>

                  <div className="bg-surface p-4 rounded border border-outline-variant/25">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-ui-label text-[13px] font-bold text-primary">
                        Jan 27–31, 1948 — The Crockett Hearing &amp; The Community Split
                      </span>
                      <span className="font-archival-mono text-[11px] text-on-surface-variant">
                        Crowd Overflows Decatur St. Station
                      </span>
                    </div>
                    <p className="font-body-prose text-[14px] text-on-surface-variant mb-2">
                      “Bishop” E. D. Crockett claims constitutional protection under religious
                      liberty clauses, insisting that blessed water and sacred soil constitute
                      sacraments of his incorporated spiritualist assembly. The courtroom packs with
                      hundreds of working-class congregants testifying to miraculous recoveries.
                    </p>
                    <div className="bg-surface-container px-2.5 py-1 rounded font-archival-mono text-[11px] text-on-surface-variant">
                      Public Forum: Over 120 Letters received by ADW Editor C. A. Scott
                    </div>
                  </div>

                  <div className="bg-surface p-4 rounded border border-outline-variant/25">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-ui-label text-[13px] font-bold text-primary">
                        April 20, 1948 — The Verdict &amp; The Mysterious Roll of $100 Bills
                      </span>
                      <span className="font-archival-mono text-[11px] text-on-surface-variant">
                        Fulton Superior Court
                      </span>
                    </div>
                    <p className="font-body-prose text-[14px] text-on-surface-variant mb-2">
                      Guilty of practicing medicine without a license. Ford receives a $1,000 fine
                      and a suspended prison sentence. Before the bailiff can step forward, an
                      impeccably dressed, unnamed elderly church patroness produces a thick roll of
                      $100 bills, pays the court clerk in full, and whisks Ford away in a black
                      Packard.
                    </p>
                    <div className="bg-surface-container px-2.5 py-1 rounded font-archival-mono text-[11px] text-on-surface-variant">
                      ADW Apr 21, 1948: “The Conjure Market Defies the Court”
                    </div>
                  </div>
                </div>
              </div>

              {/* Atlanta Speaks Forum Grid */}
              <div className="bg-surface-container p-6 rounded border border-outline-variant/30 shadow-xs">
                <h3 className="font-display-serif text-[20px] font-semibold text-on-surface mb-1">
                  “Atlanta Speaks”: The 1948 Editorial Forum Voices
                </h3>
                <p className="font-body-prose text-[14px] text-on-surface-variant mb-4">
                  When the <em className="italic">Daily World</em> asked its public whether to
                  eradicate folk practitioners, letters exposed deep ideological fissures across
                  class, gender, and theology.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-surface p-4 rounded border border-outline-variant/25">
                    <span className="font-ui-label text-[10px] uppercase font-bold text-primary block mb-1">
                      The Theologian
                    </span>
                    <span className="font-body-prose text-[14px] font-semibold text-on-surface block">
                      Dr. George D. Kelsey
                    </span>
                    <span className="font-ui-label text-[11px] text-secondary block mb-2">
                      Dean of Morehouse Religion
                    </span>
                    <p className="font-body-prose text-[13px] text-on-surface-variant italic">
                      “Superstition is a psychological opiate rooted in insecurity. But it will
                      never be eradicated by police batons while Jim Crow closes legitimate
                      opportunities for healing and hope.”
                    </p>
                  </div>

                  <div className="bg-surface p-4 rounded border border-outline-variant/25">
                    <span className="font-ui-label text-[10px] uppercase font-bold text-primary block mb-1">
                      The Churchwoman
                    </span>
                    <span className="font-body-prose text-[14px] font-semibold text-on-surface block">
                      Mrs. Mary E. Watson
                    </span>
                    <span className="font-ui-label text-[11px] text-secondary block mb-2">
                      Letter to Editor, Feb 26
                    </span>
                    <p className="font-body-prose text-[13px] text-on-surface-variant italic">
                      “Saint Paul writes clearly in 1 Corinthians 12 of the diversity of
                      gifts—healing, miracles, prophecy. Do not condemn the Holy Spirit because
                      wolves take money for what God gave free.”
                    </p>
                  </div>

                  <div className="bg-surface p-4 rounded border border-outline-variant/25">
                    <span className="font-ui-label text-[10px] uppercase font-bold text-primary block mb-1">
                      The Working Postman
                    </span>
                    <span className="font-body-prose text-[14px] font-semibold text-on-surface block">
                      M. B. Beavers Jr.
                    </span>
                    <span className="font-ui-label text-[11px] text-secondary block mb-2">
                      Forum Reply, Jan 31
                    </span>
                    <p className="font-body-prose text-[13px] text-on-surface-variant italic">
                      “Why must the Black newspaper pretend superstition is a Negro disease? I carry
                      mail to the grandest white mansions in Buckhead, and their mailbags are
                      crammed full of lucky charms.”
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Chapter IV */}
            <section className="flex flex-col space-y-5" id="chapter-4">
              <div className="flex items-center gap-2 font-ui-label text-[11px] uppercase tracking-widest">
                <span className="text-primary font-bold">Chapter IV</span>
                <span className="text-outline">—</span>
                <span className="text-on-surface-variant">Theological Schism</span>
              </div>
              <h2 className="font-display-serif text-[30px] text-on-surface font-semibold tracking-tight leading-snug">
                The Pulpit and the Séance: Richmond’s Broadsheet War of 1927–1928
              </h2>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                In December 1927, Richmond, Virginia, became the arena for a fierce, highly
                publicized theological confrontation documented page by page in John Mitchell Jr.’s
                crusading <em className="italic">Richmond Planet</em>.
                <button
                  type="button"
                  onClick={() => jumpToFootnote('cite-4')}
                  className="text-primary font-bold ml-0.5 align-super text-[12px] hover:underline"
                >
                  [4]
                </button>{' '}
                The conflict pitted Reverend Charles S. Morris, the veteran pastor of Fifth Street
                Baptist Church, against visiting evangelist Reverend G. Wilson Becton and his wife,
                Sister Josephine Becton (known in New York circles as “Madame Bufford”).
              </p>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                Crucially, Morris did not attack the Bectons from the perspective of
                twentieth-century secular rationalism. He did not dismiss spiritualism as mere
                trickery or conjuring illusion. Instead, Morris affirmed that spirit communication
                was terrifyingly genuine—but that what Sister Becton contacted in her séances were
                not departed Christian kin, but demonic familiars and necromantic spirits explicitly
                condemned by Levitical law.
              </p>

              {/* Contested Nomenclature Table */}
              <div className="bg-surface-container-high p-5 rounded border border-outline-variant/30 shadow-xs">
                <span className="font-ui-label text-[10px] uppercase tracking-widest text-primary font-bold block mb-1">
                  Contested Nomenclature
                </span>
                <h3 className="font-display-serif text-[20px] font-semibold text-on-surface mb-1">
                  The Semantic Battle in the Richmond Planet
                </h3>
                <p className="font-body-prose text-[14px] text-on-surface-variant mb-4">
                  How both sides deployed conflicting vocabulary to claim authority or brand heresy.
                </p>
                <div className="overflow-x-auto bg-surface rounded border border-outline-variant/25">
                  <table className="w-full text-left font-body-prose text-[13px]">
                    <thead className="bg-surface-container font-ui-label text-[11px] uppercase tracking-wider text-on-surface">
                      <tr>
                        <th className="p-3">Designation</th>
                        <th className="p-3">Claimed Provenance</th>
                        <th className="p-3">Pulpit Condemnation</th>
                        <th className="p-3">Tariff / Fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/30 text-on-surface-variant font-archival-mono text-[12px]">
                      <tr>
                        <td className="p-3 font-bold text-on-surface">Prophetess</td>
                        <td className="p-3">2 Kings 22; 1 Samuel 9 (Huldah)</td>
                        <td className="p-3">Demonic Deception</td>
                        <td className="p-3">Free Church Offering</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-on-surface">Scientific Spiritualist</td>
                        <td className="p-3">Sir Arthur Conan Doyle movement</td>
                        <td className="p-3">Necromancy &amp; Witchcraft</td>
                        <td className="p-3">75¢ Admission / $3 Sitting</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-on-surface">Medium (“Double Veil”)</td>
                        <td className="p-3">Caul birth; Spirit communion</td>
                        <td className="p-3">Familiar Spirits (Deut. 18)</td>
                        <td className="p-3">Private Consolation</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-on-surface">Hoodoo Worker</td>
                        <td className="p-3">Herbal roots &amp; ancestral lore</td>
                        <td className="p-3">Commercial Racket &amp; Ignorance</td>
                        <td className="p-3">Variable Root Tariffs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                In his celebrated interview with John Mitchell Jr. on February 4, 1928, Sister Becton
                defended her ordained status as head of the Allen Memorial Spiritualist Church in
                Harlem. She vehemently repudiated the label of “fortune teller” or “hoodoo woman,”
                insisting that her clairvoyant gifts were consecrated through Christian scripture,
                validated by scientific inquiry into the afterlife, and performed solely for the
                comfort of grieving mothers whose sons had perished in the Great War.
              </p>
            </section>

            {/* Chapter V */}
            <section className="flex flex-col space-y-5" id="chapter-5">
              <div className="flex items-center gap-2 font-ui-label text-[11px] uppercase tracking-widest">
                <span className="text-primary font-bold">Chapter V</span>
                <span className="text-outline">—</span>
                <span className="text-on-surface-variant">Epistemological Shift</span>
              </div>
              <h2 className="font-display-serif text-[30px] text-on-surface font-semibold tracking-tight leading-snug">
                From ‘Backwardness’ to Ancestral Inheritance: The Century-Long Transformation
              </h2>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                Over the course of a century, the Black press underwent a profound epistemological
                transformation in its relationship to folk belief. In the 1890s, dominated by the
                Victorian respectability ethos of the post-Reconstruction elite, broadsheet
                columnists routinely treated conjure as a humiliating badge of servitude that
                undermined arguments for civil equality. Superstition was an impediment to be
                excised by the blackboard and the industrial school.
              </p>
              <p className="font-body-prose text-[17px] text-on-surface leading-[1.75]">
                By the mid-1970s, however, propelled by the Civil Rights and Black Arts movements, a
                new generation of scholars and theological thinkers reframed folk practices as
                resilient forms of African cultural retention. In February 1974, the{' '}
                <em className="italic">Carolina Times</em> reported that Reverend Philip R. Cousin
                had undertaken an institutional study of African-derived religious systems,
                affirming voodoo as a legitimate liturgical theology rather than criminal chicanery.
              </p>

              {/* 1977 Faheem Ashanti Panel */}
              <div className="bg-surface-container p-5 rounded border border-outline-variant/30 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-outline-variant/30">
                  <span className="font-ui-label text-[12px] font-bold text-primary uppercase tracking-wider">
                    The 1977 Epistemological Turning Point
                  </span>
                  <span className="bg-surface-container-highest px-2.5 py-0.5 rounded font-archival-mono text-[11px] text-on-surface-variant">
                    Carolina Times · March 26, 1977
                  </span>
                </div>
                <h4 className="font-display-serif text-[20px] font-semibold text-on-surface mb-2">
                  Dr. Faheem C. Ashanti &amp; “Black Mind Rhythm”
                </h4>
                <p className="font-body-prose text-[14px] text-on-surface-variant mb-3 leading-relaxed">
                  Writing across an eight-part monograph series, North Carolina Central University
                  psychology professor Faheem C. Ashanti dismantled the colonial terminology of the
                  Southern press. Ashanti argued that what white anthropologists and assimilated Black
                  editors had collectively branded as “witchcraft” and “superstition” was in reality
                  an integrated West African holistic worldview that refused to sever healing from
                  theology, the living from the dead, or bodily illness from spiritual disharmony.
                </p>
                <div className="bg-surface p-4 rounded border border-outline-variant/25 font-body-prose text-[14px] text-on-surface italic">
                  “White Southerners condemned as superstition the sacred beliefs of enslaved Africans
                  they could neither comprehend nor control. In doing so, they taught Black people
                  to despise their own ancestral shields.”
                  <span className="not-italic block mt-2 font-ui-label text-[11px] text-right font-bold text-primary">
                    — Dr. Faheem C. Ashanti (Carolina Times, Part 5)
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* Scholarly Marginalia & Facsimile Callouts Column (5 Columns) */}
          <aside className="lg:col-span-5 flex flex-col space-y-6">
            <div className="bg-surface-container-low p-5 rounded border border-outline-variant/30 shadow-sm lg:sticky lg:top-36">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-outline-variant/30">
                <span className="font-ui-label text-[11px] uppercase tracking-widest text-primary font-bold">
                  Primary Facsimile Specimen
                </span>
                <span className="font-archival-mono text-[11px] text-on-surface-variant">
                  DOCKET #1886-ST
                </span>
              </div>

              <div className="w-full flex justify-center py-4 bg-surface rounded border border-outline-variant/25 mb-4">
                <ArchivalImage
                  src={SCHOLAR_IMPRINT_URL}
                  alt="The Scholar Imprint Est. 1886 colophon seal"
                  className="w-44 h-44 object-contain"
                  fallbackTitle="The Scholar Imprint"
                  fallbackSubtitle="Est. 1886 · Colophon Seal"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <span className="font-ui-label text-[12px] uppercase tracking-wider text-on-surface font-bold">
                  The Southern Press Colophon
                </span>
                <p className="font-body-prose text-[14px] text-on-surface-variant leading-relaxed">
                  Engraved masthead seal utilized on special monograph reprints, synthesizing the
                  movable printing press with the scholarly pen and the open ledger of community
                  history.
                </p>
              </div>

              {/* Microfiche Document Callout */}
              <div className="mt-4 bg-surface p-3.5 rounded border border-outline-variant/25">
                <div className="flex items-center justify-between gap-2 text-primary mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">newspaper</span>
                    <span className="font-ui-label text-[11px] uppercase font-bold">
                      Savannah Tribune Record
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('facsimile', 'sav-1886')}
                    className="font-ui-label text-[10px] uppercase tracking-wider text-primary hover:underline font-semibold"
                  >
                    Open in Viewer →
                  </button>
                </div>
                <p className="font-archival-mono text-[11px] text-on-surface-variant leading-relaxed">
                  [1893-09-09 p2] · LOC sn84020323
                  <br />
                  “The negro doctors have banded themselves together... It is hoped they will make
                  short work of the voodoo doctor who has so long imposed upon the credulity of our
                  people.”
                </p>
              </div>

              {/* Marginal Footnotes #1–#4 */}
              <div className="mt-3 space-y-2.5">
                {[
                  {
                    id: 'cite-1',
                    label: 'Citation [1] · Advertising Contradiction',
                    body: 'Savannah Tribune, July 26, 1923, p. 1 [earlier verification]. Cross-checked against digital microfiche holdings showing recurring entries for Madam Sarah through Nov 1926.',
                  },
                  {
                    id: 'cite-2',
                    label: 'Citation [2] · Medical Disparity',
                    body: 'Editorial, “Our Medical Men,” Savannah Tribune, Sept 9, 1893, p. 2. Library of Congress Chronicling America digital scans.',
                  },
                  {
                    id: 'cite-3',
                    label: 'Citation [3] · Tuberculosis Bulletin',
                    body: 'Terry J. Hurley, “Belief in Voodoo Impedes TB Work,” Palmetto Leader (Columbia, SC), Feb 22, 1941, p. 4; Mar 1, 1941, p. 1.',
                  },
                  {
                    id: 'cite-4',
                    label: 'Citation [4] · Richmond Necromancy Debate',
                    body: 'Rev. Charles S. Morris, “The Deception of Modern Mediums,” Richmond Planet, Jan 7, 1928, pp. 1, 4. Verified via Library of Congress Chronicling America collection.',
                  },
                ].map((fn) => (
                  <div
                    key={fn.id}
                    id={fn.id}
                    className={`bg-surface p-3 rounded border transition-colors ${
                      highlightedCite === fn.id
                        ? 'border-primary bg-primary-fixed/25'
                        : 'border-outline-variant/25'
                    }`}
                  >
                    <span className="font-ui-label text-[11px] text-primary font-bold block mb-0.5">
                      {fn.label}
                    </span>
                    <p className="font-body-prose text-[13px] text-on-surface-variant leading-snug">
                      {fn.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Interactive Citation Index & Filterable Archival Registry */}
        <section
          className="w-full bg-surface-container mt-14 p-6 md:p-8 rounded border border-outline-variant/30 shadow-sm"
          id="citations"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 mb-5 border-b border-outline-variant/30">
            <div>
              <span className="font-ui-label text-[11px] uppercase tracking-widest text-primary font-bold block mb-1">
                Critical Apparatus
              </span>
              <h2 className="font-display-serif text-[28px] md:text-[32px] text-on-surface font-semibold">
                Archival Registry &amp; Verified Citations
              </h2>
              <p className="font-body-prose text-[14px] text-on-surface-variant max-w-2xl mt-1">
                Representative inventory from 43 examined historic issues across Georgia, Virginia,
                North Carolina, and South Carolina. Filter citations by title or search by keyword.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { key: 'ALL', label: 'All (43)' },
                { key: 'Savannah Tribune', label: 'Savannah Tribune' },
                { key: 'Atlanta Daily World', label: 'Atlanta Daily World' },
                { key: 'Richmond Planet', label: 'Richmond Planet' },
                { key: 'Carolina Times', label: 'Carolina Times' },
              ].map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setPaperFilter(btn.key)}
                  className={`px-3 py-1.5 rounded font-ui-label text-[11px] uppercase tracking-wider font-semibold transition-colors whitespace-nowrap ${
                    paperFilter === btn.key
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'bg-surface text-on-surface hover:bg-surface-container-high border border-outline-variant/30'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full max-w-md">
              <input
                type="text"
                value={citationSearch}
                onChange={(e) => setCitationSearch(e.target.value)}
                placeholder="Search keyword (e.g. 'lodestone', 'Becton', 'TB', '1948')..."
                className="w-full bg-surface pl-3 pr-10 py-2 text-on-surface font-body-prose text-[14px] rounded border border-outline-variant/40 focus:outline-none focus:border-primary transition-colors"
              />
              <span className="material-symbols-outlined absolute right-3 top-2.5 text-on-surface-variant text-[20px]">
                search
              </span>
            </div>
            <span className="font-ui-label text-[12px] text-secondary tabular-nums">
              Showing {filteredCitations.length} of {MONOGRAPH_CITATIONS.length} indexed specimen
              records
            </span>
          </div>

          <div className="w-full overflow-x-auto bg-surface rounded border border-outline-variant/30">
            <table className="w-full text-left font-body-prose text-[14px]">
              <thead className="bg-surface-container-high font-ui-label text-[11px] uppercase tracking-wider text-on-surface">
                <tr>
                  <th className="p-3">Date / Ref</th>
                  <th className="p-3">Periodical</th>
                  <th className="p-3">Domain</th>
                  <th className="p-3">Archival Evidence &amp; Finding</th>
                  <th className="p-3">Mark</th>
                  <th className="p-3 text-right">Save</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/25 text-on-surface text-[13px]">
                {filteredCitations.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-secondary">
                      No citations matched your filter.
                    </td>
                  </tr>
                ) : (
                  filteredCitations.map((row) => {
                    const bmId = `monograph-${row.id}`;
                    const saved = isBookmarked(bmId);
                    return (
                      <tr
                        key={row.id}
                        className="hover:bg-surface-container-low transition-colors"
                      >
                        <td className="p-3 font-archival-mono font-bold text-primary whitespace-nowrap">
                          {row.dateRef}
                        </td>
                        <td className="p-3 font-ui-label font-medium text-on-surface whitespace-nowrap">
                          {row.paper}
                        </td>
                        <td className="p-3 font-ui-label text-[11px] uppercase tracking-wider text-secondary whitespace-nowrap">
                          {row.domain}
                        </td>
                        <td className="p-3 text-on-surface-variant">{row.finding}</td>
                        <td className="p-3 font-archival-mono font-bold whitespace-nowrap">
                          <span
                            className={
                              row.mark === '[image]'
                                ? 'text-primary'
                                : row.mark === '[earlier]'
                                  ? 'text-tertiary-container'
                                  : 'text-secondary'
                            }
                          >
                            {row.mark}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              onToggleBookmark({
                                id: bmId,
                                title: `${row.paper} (${row.dateRef})`,
                                subtitle: `Citation · ${row.domain}`,
                                page: 'monograph',
                                targetId: 'citations',
                              })
                            }
                            aria-label={saved ? 'Remove bookmark' : 'Bookmark citation'}
                            className={`p-1.5 rounded transition-colors ${
                              saved
                                ? 'text-primary bg-primary-fixed/40'
                                : 'text-secondary hover:text-primary hover:bg-surface-container'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              {saved ? 'bookmark_added' : 'bookmark_add'}
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 bg-surface-container-low p-3.5 rounded border border-outline-variant/25 flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
              info
            </span>
            <div className="flex flex-col text-on-surface-variant font-body-prose text-[13px]">
              <span className="font-bold text-on-surface">Methodological Mark Verification Key</span>
              <span>
                <strong>[image]</strong> indicates the research team verified high-resolution
                microfilm/facsimile scans directly. <strong>[OCR]</strong> indicates raw optical
                character recognition machine transcripts; consult repository links before citation.{' '}
                <strong>[earlier]</strong> designates items carried over from prior print dockets
                under verification review.
              </span>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
};
