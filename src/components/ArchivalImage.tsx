import React, { useState } from 'react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const ArchivalImage: React.FC<ArchivalImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Archival Microfilm Facsimile',
  fallbackSubtitle = 'LOC / DigitalNC Master Preservation Frame',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ece4d4] via-[#e2d7c1] to-[#d6c8ae] text-[#480017] p-4 text-center border border-[#c8beac] ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[32px] opacity-70 mb-1">
          newspaper
        </span>
        <span className="font-display-serif text-sm font-semibold leading-snug">
          {fallbackTitle}
        </span>
        <span className="font-ui-label text-[10px] uppercase tracking-widest text-[#554244] mt-1">
          {fallbackSubtitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
