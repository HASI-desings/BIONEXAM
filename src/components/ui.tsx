import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import type { ReactNode } from 'react';

const SITE = 'https://bionexam-site.vercel.app';

/* ---------- Logo ---------- */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="logo">
      <span className="logo__tile">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M5 4c0 5.5 12 6 12 11M17 4c0 5.5-12 6-12 11" stroke="#FBF7C4" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M6 7.5h10M6.5 11h9M7 14.5h8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
        </svg>
      </span>
      <span className="logo__word" style={light ? { color: '#fff' } : undefined}>
        BioNexam
      </span>
    </span>
  );
}

/* ---------- Arrow icon ---------- */
export const ArrowUR = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M4 12L12 4M12 4H5M12 4V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Buttons (polymorphic: link or button) ---------- */
type BtnVariant = 'primary' | 'butter' | 'ghost' | 'light';
interface BtnProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: BtnVariant;
  children: ReactNode;
  arrow?: boolean;
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
}

export function Button({
  to,
  href,
  onClick,
  variant = 'primary',
  children,
  arrow = variant === 'primary' || variant === 'light',
  type = 'button',
  className = '',
  disabled,
}: BtnProps) {
  const cls = `btn btn--${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="arrow">
          <ArrowUR />
        </span>
      )}
    </>
  );
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}

/* ---------- Eyebrow ---------- */
export const Eyebrow = ({ children, center }: { children: ReactNode; center?: boolean }) => (
  <span className={`eyebrow ${center ? 'center' : ''}`}>{children}</span>
);

/* ---------- SEO ---------- */
export function Seo({ title, description, path = '' }: { title: string; description: string; path?: string }) {
  const url = SITE + path;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE}/og-image.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE}/og-image.png`} />
    </Helmet>
  );
}

/* ---------- Masked reveal heading ----------
   Pass an array of lines; each is wrapped for the GSAP line reveal. */
export function RevealLines({ lines, className = '' }: { lines: ReactNode[]; className?: string }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span className="reveal-mask" key={i}>
          <span className="reveal-line">{l}</span>
        </span>
      ))}
    </span>
  );
}
