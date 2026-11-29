import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';

/**
 * Pinned horizontal rail: as you scroll vertically the track translates
 * sideways. On touch / reduced-motion it degrades to a native scroll-snap
 * carousel (CSS handles that via the .scrubrail--static class).
 */
export default function ScrubRail({ children, count }: { children: ReactNode; count: number }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current;
    const trk = track.current;
    if (!sec || !trk) return;
    const touch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 860;
    if (touch || prefersReducedMotion()) {
      sec.classList.add('scrubrail--static');
      return;
    }
    sec.classList.remove('scrubrail--static');

    const ctx = gsap.context(() => {
      const getDistance = () => trk.scrollWidth - window.innerWidth + 120;
      const tween = gsap.to(trk, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.4}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, sec);

    return () => ctx.revert();
  }, [count]);

  return (
    <div className="scrubrail" ref={section}>
      <div className="scrubrail__track" ref={track}>
        {children}
      </div>
    </div>
  );
}
