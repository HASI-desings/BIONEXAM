import { useEffect, useRef } from 'react';
import world from '../data/worldDots.json';
import { gsap, prefersReducedMotion } from '../lib/motion';

// equirectangular projection into a 1000×460 viewBox
const W = 1000;
const H = 460;
const project = (lon: number, lat: number) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];

const PINS: { name: string; lon: number; lat: number }[] = [
  { name: 'Germany', lon: 10.4, lat: 51.1 },
  { name: 'United Kingdom', lon: -1.5, lat: 52.5 },
  { name: 'USA', lon: -98, lat: 39 },
  { name: 'Pakistan', lon: 69.3, lat: 30.3 },
  { name: 'KSA', lon: 45, lat: 24 },
  { name: 'China', lon: 104, lat: 35 },
  { name: 'Malaysia', lon: 101.9, lat: 4.2 },
  { name: 'Australia', lon: 133, lat: -25 },
  { name: 'New Zealand', lon: 174, lat: -41 },
];

export default function WorldMap() {
  const ref = useRef<SVGSVGElement>(null);
  const { dots } = world as unknown as { dots: [number, number][] };

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const pins = el.querySelectorAll('.wm-pin');
    const ctx = gsap.context(() => {
      gsap.from(pins, {
        scale: 0,
        opacity: 0,
        transformOrigin: 'center',
        duration: 0.6,
        ease: 'back.out(2)',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={ref} className="worldmap" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Our team spans 9 countries">
      <g fill="#9DBBF5">
        {dots.map(([lon, lat], i) => {
          const [x, y] = project(lon, lat);
          return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="1.5" />;
        })}
      </g>
      <g>
        {PINS.map((p) => {
          const [x, y] = project(p.lon, p.lat);
          return (
            <g key={p.name} className="wm-pin" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <circle r="9" fill="#1B52C9" opacity="0.18" />
              <circle r="4" fill="#1B52C9" />
              <circle r="4" fill="none" stroke="#1B52C9" strokeWidth="1">
                <animate attributeName="r" from="4" to="12" dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.6" to="0" dur="2.4s" repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
