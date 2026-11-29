import type { ReactNode } from 'react';
import { useCountUp, useRise } from '../lib/motion';
import { Eyebrow } from './ui';

/* ---------- Count-up stat ---------- */
export function Stat({ value, decimals = 0, suffix = '', label }: { value: number; decimals?: number; suffix?: string; label: string }) {
  const ref = useCountUp(value, decimals);
  return (
    <div className="stat">
      <div className="stat__num mono-sub">
        <span ref={ref}>0</span>
        {suffix}
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}

export function StatRow({ items }: { items: { value: number; decimals?: number; suffix?: string; label: string }[] }) {
  const ref = useRise<HTMLDivElement>();
  return (
    <div className="statrow" ref={ref}>
      {items.map((s, i) => (
        <div data-rise key={i}>
          <Stat {...s} />
        </div>
      ))}
    </div>
  );
}

/* ---------- Infinite marquee ---------- */
export function Marquee<T>({
  items,
  reverse = false,
  speed = 42,
  render,
}: {
  items: T[];
  reverse?: boolean;
  speed?: number;
  render: (i: T, k: number) => ReactNode;
}) {
  const content = [...items, ...items];
  return (
    <div className="marquee" data-reverse={reverse ? 'true' : 'false'}>
      <div className="marquee__track" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        {content.map((it, k) => render(it, k))}
      </div>
    </div>
  );
}

/* ---------- Section header (eyebrow + heading + optional aside) ---------- */
export function SectionHead({
  eyebrow,
  title,
  aside,
  center,
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`sectionhead ${center ? 'sectionhead--center' : ''}`}>
      <div>
        <Eyebrow center={center}>{eyebrow}</Eyebrow>
        <h2 className="h2 sectionhead__title">{title}</h2>
      </div>
      {aside && <div className="sectionhead__aside">{aside}</div>}
    </div>
  );
}

/* ---------- Scroll-scrubbed statement (muted → ink word by word) ---------- */
import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';

export function ScrubStatement({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll('.scrub-word');
    if (prefersReducedMotion()) {
      gsap.set(words, { color: 'var(--ink)' });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.to(words, {
        color: 'var(--ink)',
        stagger: 0.5,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 55%', scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [text]);

  return (
    <p className={`statement scrub ${className}`} ref={ref}>
      {text.split(' ').map((w, i) => (
        <span className="scrub-word" key={i}>
          {w}{' '}
        </span>
      ))}
    </p>
  );
}
