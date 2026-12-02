import type { SVGProps } from 'react';

/**
 * Hand-drawn icon set for the eight "Why JED" tiles — replaces the generic
 * lucide glyphs. All share one 48-unit grid, a 2px round-capped line in
 * currentColor (white on the tiles) and one accent tone (--why-accent, the
 * site's pale teal) used sparingly for a fill, a seal or a dot so the eight
 * read as a family rather than eight unrelated pictograms.
 */
type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const ACCENT = 'var(--why-accent)';

/** Shield with a gear: trained to the maker's spec. */
export function TrainedIcon(props: IconProps) {
  const teeth = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const x1 = 24 + Math.cos(a) * 7.2, y1 = 24 + Math.sin(a) * 7.2;
    const x2 = 24 + Math.cos(a) * 9.6, y2 = 24 + Math.sin(a) * 9.6;
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });
  return (
    <svg {...base} {...props}>
      <path d="M24 4.5 40.5 10.5V23c0 10.5-7 17.5-16.5 20.5C14.5 40.5 7.5 33.5 7.5 23V10.5L24 4.5Z" />
      <circle cx="24" cy="24" r="6.2" />
      {teeth}
      <circle cx="24" cy="24" r="2.1" fill={ACCENT} stroke="none" />
    </svg>
  );
}

/** Rosette seal with a check and two ribbon tails. */
export function CertifiedCheckIcon(props: IconProps) {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const x1 = 24 + Math.cos(a) * 11.2, y1 = 19 + Math.sin(a) * 11.2;
    const x2 = 24 + Math.cos(a) * 13.6, y2 = 19 + Math.sin(a) * 13.6;
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="19" r="9" />
      {ticks}
      <path d="M19.5 19.2 22.6 22.3 28.8 15.8" stroke={ACCENT} strokeWidth="2.4" />
      <path d="M18.5 30.5 16.5 43l7.5-4.2L31.5 43l-2-12.5" />
    </svg>
  );
}

/** Rosette seal with a star and a single ribbon. */
export function CertifiedStarIcon(props: IconProps) {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6 + Math.PI / 12;
    const x1 = 24 + Math.cos(a) * 11.2, y1 = 19 + Math.sin(a) * 11.2;
    const x2 = 24 + Math.cos(a) * 13.6, y2 = 19 + Math.sin(a) * 13.6;
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="19" r="9" />
      {ticks}
      <path d="m24 13.4 1.75 3.6 3.95.55-2.85 2.75.7 3.9L24 22.35l-3.55 1.85.7-3.9-2.85-2.75 3.95-.55L24 13.4Z" fill={ACCENT} stroke="none" />
      <path d="M20 31v12l4-3 4 3V31" />
    </svg>
  );
}

/** Shield carrying the number ten. */
export function WarrantyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M24 4.5 40.5 10.5V23c0 10.5-7 17.5-16.5 20.5C14.5 40.5 7.5 33.5 7.5 23V10.5L24 4.5Z" />
      <path d="M17 17.5l3-2v14" />
      <rect x="24.5" y="15.5" width="7" height="14" rx="3.5" />
      <path d="M17.5 35.5h13" stroke={ACCENT} strokeWidth="2.4" />
    </svg>
  );
}

/** Hexagonal plaque with the figure and a plus: years on the tools. */
export function ExperienceIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M24 4 41 13.75v19.5L24 43 7 33.25v-19.5L24 4Z" />
      <text x="22" y="29" textAnchor="middle" fontSize="15" fontWeight="800" fill="currentColor" stroke="none" fontFamily="inherit" letterSpacing="-0.5">
        25
      </text>
      <path d="M32.5 19v6M29.5 22h6" stroke={ACCENT} strokeWidth="2.4" />
      <path d="M16 34.5h16" stroke={ACCENT} strokeWidth="2" />
    </svg>
  );
}

/** Licence card with a sealed check. */
export function LicensedIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5.5" y="10.5" width="37" height="27" rx="4" />
      <circle cx="16" cy="21" r="3.6" />
      <path d="M9.5 31.5c1.2-3.3 3.6-5 6.5-5s5.3 1.7 6.5 5" />
      <path d="M26 19h11M26 25h8" />
      <circle cx="35.5" cy="32.5" r="5.5" fill={ACCENT} stroke="none" />
      <path d="m33 32.6 1.8 1.8 3.4-3.6" stroke="hsl(220 22% 7%)" strokeWidth="2" />
    </svg>
  );
}

/** Price tag with the figure on it. */
export function PricingIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 7.5h15.2a3 3 0 0 1 2.1.9l17 17a3 3 0 0 1 0 4.2L28.6 41.8a3 3 0 0 1-4.2 0l-17-17a3 3 0 0 1-.9-2.1V7.5Z" />
      <circle cx="13.5" cy="14.5" r="2.4" fill={ACCENT} stroke="none" />
      <path d="M27.5 20.5c-1-1.2-2.4-1.5-3.6-.9-1.5.8-1.6 2.6-.2 3.6l3.2 2.2c1.4 1 1.3 2.8-.2 3.6-1.3.7-2.8.3-3.8-1" />
      <path d="M25.9 17.8l-.7 1.2M28.3 29.4l-.7 1.2" />
    </svg>
  );
}

/** Sparkle cluster: the site left spotless. */
export function CleanIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M22 10c1 8.4 4.3 11.7 12.7 12.7C26.3 23.7 23 27 22 35.4 21 27 17.7 23.7 9.3 22.7 17.7 21.7 21 18.4 22 10Z" />
      <path d="M36.5 7c.4 3.1 1.6 4.3 4.7 4.7-3.1.4-4.3 1.6-4.7 4.7-.4-3.1-1.6-4.3-4.7-4.7 3.1-.4 4.3-1.6 4.7-4.7Z" fill={ACCENT} stroke="none" />
      <path d="M35 31c.3 2.5 1.3 3.5 3.8 3.8-2.5.3-3.5 1.3-3.8 3.8-.3-2.5-1.3-3.5-3.8-3.8 2.5-.3 3.5-1.3 3.8-3.8Z" fill={ACCENT} stroke="none" />
    </svg>
  );
}
