import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo, Button } from './ui';
import { CurrencyToggle } from '../lib/currency';

const primary = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Services', to: '/services' },
  { label: 'Careers', to: '/careers' },
  { label: 'Meet our CEO', to: '/ceo' },
];
const community = [
  { label: 'Blog', to: '/community/blog' },
  { label: 'Forum', to: '/community/forum' },
  { label: 'FAQs', to: '/community/faqs' },
];
const more = [
  { label: 'Tools', to: '/resources/tools' },
  { label: 'Datasets', to: '/resources/datasets' },
  { label: 'Webinars', to: '/webinars' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [menu, setMenu] = useState<string | null>(null); // open dropdown
  const loc = useLocation();
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [loc.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const hoverOpen = (key: string) => {
    window.clearTimeout(closeTimer.current);
    setMenu(key);
  };
  const hoverClose = () => {
    closeTimer.current = window.setTimeout(() => setMenu(null), 120);
  };

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" aria-label="BioNexam home">
          <Logo />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          <div className={`nav__pill ${scrolled ? 'is-glass' : ''}`}>
            {primary.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`} end={l.to === '/'}>
                {l.label}
              </NavLink>
            ))}

            {[
              { key: 'community', label: 'Community', items: community },
              { key: 'more', label: 'More', items: more },
            ].map((d) => (
              <div
                key={d.key}
                className="nav__drop"
                onMouseEnter={() => hoverOpen(d.key)}
                onMouseLeave={hoverClose}
              >
                <button className="nav__link" aria-expanded={menu === d.key} aria-haspopup="true">
                  {d.label}
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden style={{ marginLeft: 5 }}>
                    <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" />
                  </svg>
                </button>
                <div className={`nav__menu ${menu === d.key ? 'is-open' : ''}`}>
                  {d.items.map((it) => (
                    <Link key={it.to} to={it.to} className="nav__menu-item">
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>

        <div className="nav__cta">
          <Link to="/login" className="btn btn--ghost nav__login">
            Login
          </Link>
          <Button to="/contact" variant="primary" className="nav__consult">
            Free Consultation
          </Button>
          <button className="nav__burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span className={open ? 'x' : ''} />
            <span className={open ? 'x' : ''} />
          </button>
        </div>
      </div>

      {/* mobile full-screen menu */}
      <div className={`mobilemenu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="mobilemenu__list">
          {[...primary, ...community, ...more].map((l, i) => (
            <Link key={l.to + i} to={l.to} className="mobilemenu__link" style={{ transitionDelay: `${0.04 * i + 0.1}s` }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mobilemenu__foot">
          <CurrencyToggle />
          <Button to="/contact" variant="primary">
            Free Consultation
          </Button>
        </div>
      </div>
    </header>
  );
}
