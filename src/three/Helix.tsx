import { useEffect, useRef, useState } from 'react';

type Orientation = 'hero' | 'vertical';

interface HelixProps {
  orientation?: Orientation;
  /** Fade + drift the cloud as the page scrolls (used on the home hero). */
  fadeOnScroll?: boolean;
  /** Horizontal bias of the fixed canvas, e.g. '0%' centred, '22%' right. */
  bias?: string;
  className?: string;
  /** Dim the whole canvas (for sections over mint/ink backgrounds). */
  opacity?: number;
}

function webglAvailable(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

/**
 * Renders the particle DNA helix on a fixed, transparent, non-interactive
 * canvas behind the page. Falls back to a static image when WebGL is
 * unavailable or the visitor prefers reduced motion.
 */
export default function Helix({
  orientation = 'vertical',
  fadeOnScroll = false,
  bias = '0%',
  className = '',
  opacity = 1,
}: HelixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState<boolean | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !webglAvailable()) {
      setFallback(true);
      return;
    }
    setFallback(false);

    let scene: { setScroll: (v: number) => void; start: () => void; dispose: () => void } | null = null;
    let onScroll: (() => void) | null = null;
    let cancelled = false;

    // lazy-load the heavy Three.js bundle
    import('./HelixScene').then(({ HelixScene }) => {
      if (cancelled || !canvasRef.current) return;
      scene = new HelixScene({ canvas: canvasRef.current, orientation });
      scene.start();

      if (fadeOnScroll) {
        onScroll = () => {
          const p = Math.min(window.scrollY / (window.innerHeight * 0.9), 1);
          scene?.setScroll(p);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
      }
    });

    return () => {
      cancelled = true;
      if (onScroll) window.removeEventListener('scroll', onScroll);
      scene?.dispose();
    };
  }, [orientation, fadeOnScroll]);

  if (fallback === null) {
    return <div className={`helix-wrap ${className}`} aria-hidden style={{ '--bias': bias } as React.CSSProperties} />;
  }

  if (fallback) {
    return (
      <div
        className={`helix-wrap helix-wrap--static ${className}`}
        aria-hidden
        style={{ '--bias': bias, opacity } as React.CSSProperties}
      >
        <img src="/helix-fallback.webp" alt="" width={900} height={1200} loading="lazy" />
      </div>
    );
  }

  return (
    <div className={`helix-wrap ${className}`} aria-hidden style={{ '--bias': bias, opacity } as React.CSSProperties}>
      <canvas ref={canvasRef} className="helix-canvas" />
    </div>
  );
}
