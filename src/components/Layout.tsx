import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './Navbar';
import Footer from './Footer';
import { Logo } from './ui';
import { ScrollTrigger, prefersReducedMotion } from '../lib/motion';

export default function Layout() {
  const loc = useLocation();
  const [wipe, setWipe] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const first = useRef(true);

  // Lenis smooth scroll, synced to GSAP ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    const id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // On route change: scroll to top + teal wipe transition
  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    // refresh triggers after new page paints
    requestAnimationFrame(() => ScrollTrigger.refresh());

    if (first.current) {
      first.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    setWipe(true);
    const t = window.setTimeout(() => setWipe(false), 460);
    return () => window.clearTimeout(t);
  }, [loc.pathname]);

  return (
    <>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <div className={`wipe ${wipe ? 'is-active' : ''}`} aria-hidden>
        <span className="wipe__logo">
          <Logo light />
        </span>
      </div>
    </>
  );
}
