import { useEffect, useRef } from 'react';

const IMAGES = [
  'trail-microscopes',
  'trail-pipette-plate',
  'trail-cells',
  'trail-researcher',
  'trail-dna',
  'trail-glassware',
  'trail-dropper',
  'trail-goggles',
  'trail-flasks',
  'trail-microscopy',
].map((n) => `/images/${n}.webp`);

/**
 * Spawns small rounded photo cards along the pointer's path inside the hero.
 * Desktop/fine-pointer only; max 6 alive; each scales up, holds, fades & drops.
 */
export default function PhotoTrail({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = containerRef.current;
    const layerEl = layer.current;
    if (!host || !layerEl) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let last = { x: 0, y: 0 };
    let started = false;
    let imgIndex = 0;
    const alive: HTMLElement[] = [];
    const MAX = 6;
    const GAP = 80;

    const spawn = (x: number, y: number) => {
      const el = document.createElement('div');
      el.className = 'trailcard';
      const img = document.createElement('img');
      img.src = IMAGES[imgIndex % IMAGES.length];
      img.loading = 'eager';
      img.width = 120;
      img.height = 150;
      img.alt = '';
      el.appendChild(img);
      imgIndex++;
      const rot = (Math.random() - 0.5) * 16;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--rot', `${rot}deg`);
      layerEl.appendChild(el);
      alive.push(el);
      // force reflow then animate in
      requestAnimationFrame(() => el.classList.add('in'));
      if (alive.length > MAX) retire(alive.shift()!);
      window.setTimeout(() => {
        const idx = alive.indexOf(el);
        if (idx > -1) {
          alive.splice(idx, 1);
          retire(el);
        }
      }, 900);
    };

    const retire = (el: HTMLElement) => {
      el.classList.remove('in');
      el.classList.add('out');
      window.setTimeout(() => el.remove(), 600);
    };

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (!started) {
        started = true;
        last = { x, y };
        return;
      }
      const dx = x - last.x;
      const dy = y - last.y;
      if (Math.hypot(dx, dy) >= GAP) {
        spawn(x, y);
        last = { x, y };
      }
    };

    host.addEventListener('pointermove', onMove);
    return () => {
      host.removeEventListener('pointermove', onMove);
      alive.forEach((el) => el.remove());
    };
  }, [containerRef]);

  return <div className="trail-layer" ref={layer} aria-hidden />;
}
