import React from 'react';
import { PageId } from '../types';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId, targetId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ activePage, onNavigate }) => {
  return (
    <footer className="w-full bg-surface-container-low text-on-surface mt-12 border-t border-outline-variant/25 no-print">
      <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10 lg:px-16 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-display-serif text-[20px] font-semibold text-primary">
              The Southern Press Archival Review
            </span>
            <p className="font-body-prose text-[14px] leading-relaxed text-on-surface-variant max-w-md">
              A peer-reviewed digital humanities quarterly dedicated to archival recovery,
              bibliographic forensics, and material culture in late 19th and 20th-century Southern
              and diaspora serial periodicals.
            </p>
            <div className="flex items-center gap-3 mt-1 font-ui-label text-[11px] uppercase tracking-widest text-on-surface-variant">
              <span>Accession Index: LOC-CA-REV-1977-80</span>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <span className="font-ui-label text-[12px] uppercase tracking-wider text-on-surface font-semibold mb-1">
              Repository Provenance &amp; Cooperation
            </span>
            <p className="font-body-prose text-[14px] leading-relaxed text-on-surface-variant">
              Microfiche preservation scans corroborated with the Library of Congress{' '}
              <em>Chronicling America</em> historic newspaper directory, DigitalNC, the
              Moorland-Spingarn Research Center, and the Schomburg Center for Research in Black
              Culture.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="font-ui-label text-[12px] uppercase tracking-wider text-on-surface font-semibold mb-1">
              Archival Index
            </span>
            <nav className="flex flex-col gap-2 items-start font-ui-label text-[11px] uppercase tracking-wider text-on-surface-variant">
              <button
                type="button"
                onClick={() => onNavigate('monograph')}
                className={`hover:text-primary transition-colors text-left ${
                  activePage === 'monograph' ? 'text-primary font-semibold' : ''
                }`}
              >
                The Monograph Essay
              </button>
              <button
                type="button"
                onClick={() => onNavigate('facsimile')}
                className={`hover:text-primary transition-colors text-left ${
                  activePage === 'facsimile' ? 'text-primary font-semibold' : ''
                }`}
              >
                Facsimile &amp; Microfilm Explorer
              </button>
              <button
                type="button"
                onClick={() => onNavigate('timeline')}
                className={`hover:text-primary transition-colors text-left ${
                  activePage === 'timeline' ? 'text-primary font-semibold' : ''
                }`}
              >
                Interactive Timeline (1876–1977)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('lexicon')}
                className={`hover:text-primary transition-colors text-left ${
                  activePage === 'lexicon' ? 'text-primary font-semibold' : ''
                }`}
              >
                Lexicon &amp; Concordance
              </button>
              <button
                type="button"
                onClick={() => onNavigate('methodology')}
                className={`hover:text-primary transition-colors text-left ${
                  activePage === 'methodology' ? 'text-primary font-semibold' : ''
                }`}
              >
                Editorial Board &amp; Methodology
              </button>
            </nav>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-6 border-t border-outline-variant/30 gap-4">
          <span className="font-ui-label text-[11px] uppercase tracking-widest text-on-surface-variant">
            © 2024 The Southern Press Archival Review · Open Access CC-BY-NC 4.0
          </span>
          <div className="flex flex-wrap items-center gap-6 font-ui-label text-[11px] uppercase tracking-widest text-on-surface-variant">
            <span className="text-primary font-semibold">ISSN 2471-8890</span>
            <span>LCCN 2023-948110</span>
            <span>DOI: 10.1086/spar.1880.1977</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
