/* Custom line-drawn SVG icons for the About expertise grid.
   Each is stroke-based, 40×40, currentColor. */
import type { ReactNode } from 'react';

const S = ({ children }: { children: ReactNode }) => (
  <svg width="38" height="38" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

export const IconGenomics = () => (
  <S>
    <path d="M13 6c0 8 14 10 14 18s-14 10-14 0" opacity="0.4" />
    <path d="M27 6c0 8-14 10-14 18s14 10 14 0" />
    <path d="M14 12h12M15 18h10M15 26h10M14 32h12" />
  </S>
);
export const IconStructural = () => (
  <S>
    <circle cx="12" cy="13" r="3" />
    <circle cx="28" cy="11" r="3" />
    <circle cx="20" cy="27" r="3" />
    <circle cx="30" cy="29" r="2.4" />
    <path d="M14.5 14.5l3.5 9M26.5 13l-4.5 11M22.5 26l5 2" />
  </S>
);
export const IconAI = () => (
  <S>
    <circle cx="20" cy="20" r="3" />
    <circle cx="8" cy="12" r="2.2" />
    <circle cx="8" cy="28" r="2.2" />
    <circle cx="32" cy="12" r="2.2" />
    <circle cx="32" cy="28" r="2.2" />
    <path d="M10 13l7 6M10 27l7-6M30 13l-7 6M30 27l-7-6" />
  </S>
);
export const IconVaccine = () => (
  <S>
    <path d="M24 8l8 8M28 12l-13 13-5 1 1-5L24 8z" />
    <path d="M18 15l7 7M12 30l-4 4" />
  </S>
);
export const IconDynamics = () => (
  <S>
    <circle cx="20" cy="20" r="4" />
    <ellipse cx="20" cy="20" rx="15" ry="7" />
    <ellipse cx="20" cy="20" rx="15" ry="7" transform="rotate(60 20 20)" />
    <ellipse cx="20" cy="20" rx="15" ry="7" transform="rotate(120 20 20)" />
  </S>
);
export const IconNano = () => (
  <S>
    <circle cx="20" cy="20" r="11" />
    <path d="M20 9v22M9 20h22M12 12l16 16M28 12L12 28" opacity="0.5" />
    <circle cx="20" cy="20" r="2.4" fill="currentColor" />
  </S>
);
export const IconDrug = () => (
  <S>
    <rect x="8" y="14" width="24" height="12" rx="6" transform="rotate(45 20 20)" />
    <path d="M15 15l10 10" />
  </S>
);
export const IconThesis = () => (
  <S>
    <path d="M10 7h14l6 6v20H10z" />
    <path d="M24 7v6h6M14 20h12M14 25h12M14 30h8" />
  </S>
);
export const IconWeb = () => (
  <S>
    <rect x="6" y="9" width="28" height="20" rx="2.5" />
    <path d="M6 15h28M11 24l3-3-3-3M18 24h5" />
  </S>
);

export const EXPERTISE_ICONS: Record<number, () => JSX.Element> = {
  1: IconGenomics,
  2: IconStructural,
  3: IconAI,
  4: IconVaccine,
  5: IconDynamics,
  6: IconNano,
  7: IconDrug,
  8: IconThesis,
  9: IconWeb,
};
