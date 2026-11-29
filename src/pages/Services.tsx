import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Helix from '../three/Helix';
import ScrubRail from '../components/ScrubRail';
import { Seo, Eyebrow, RevealLines, Button } from '../components/ui';
import { StatRow, SectionHead } from '../components/sections';
import { CurrencyToggle, useCurrency } from '../lib/currency';
import { useLineReveal } from '../lib/motion';
import servicesData from '../data/services.json';
import type { Service } from '../data/types';

const services = servicesData as Service[];
const CATS = ['All', 'Genomics & Sequencing', 'Structural & Drug Discovery', 'Simulation & Modeling', 'AI & Programming', 'Academic & Writing', 'Design & Media', 'Career'];
const FLAGSHIP = ['drug-design-analysis', 'vaccine-design-analysis', 'ngs-wgs-data-analysis', 'md-simulation', 'molecular-docking-analysis'];

export default function Services() {
  const titleRef = useLineReveal<HTMLHeadingElement>();
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [openDrawer, setOpenDrawer] = useState<string | null>(null);
  const { format } = useCurrency();
  const nav = useNavigate();

  const flagship = FLAGSHIP.map((s) => services.find((x) => x.slug === s)).filter(Boolean) as Service[];

  const list = useMemo(() => {
    let r = services.slice();
    if (cat !== 'All') r = r.filter((s) => s.group === cat);
    if (q.trim()) {
      const t = q.toLowerCase();
      r = r.filter((s) => s.name.toLowerCase().includes(t) || s.description.toLowerCase().includes(t) || s.sub.toLowerCase().includes(t));
    }
    return r;
  }, [cat, q]);

  const price = (s: Service) => (s.isQuote ? 'Custom quote' : `From ${format(s.fromPKR!)}`);
  const goRequest = (s: Service, mode?: string) => nav(`/services/request?service=${s.slug}${mode ? `&mode=${mode}` : ''}`);

  return (
    <>
      <Seo title="Bioinformatics Services — BioNexam" description="Expert in-silico analysis for every stage of your research: genomics, drug discovery, simulations, AI tools, academic writing and more, with NDA-backed confidentiality." path="/services" />

      <section className="pagehero pagehero--services">
        <Helix orientation="vertical" bias="32%" opacity={0.5} />
        <div className="container pagehero__inner">
          <Eyebrow>Our bioinformatics services</Eyebrow>
          <h1 className="h1" ref={titleRef}>
            <RevealLines lines={['Expert analysis for every', 'stage of your research']} />
          </h1>
          <p className="lead" style={{ maxWidth: 560 }}>
            From genomics to data visualization — computational solutions tailored to your research goals.
          </p>
          <div className="pagehero__btns">
            <Button onClick={() => nav('/services/request')} variant="primary">
              Request a Service
            </Button>
            <Button onClick={() => nav('/services/request?mode=quote')} variant="ghost" arrow={false}>
              Request a Quote
            </Button>
          </div>
        </div>
      </section>

      {/* flagship rail */}
      <section className="section tight">
        <div className="container">
          <SectionHead eyebrow="Flagship services" title="Where researchers start" />
        </div>
        <ScrubRail count={flagship.length}>
          {flagship.map((s) => (
            <button className="flagcard" key={s.slug} onClick={() => goRequest(s)}>
              <span className="flagcard__sub">{s.sub}</span>
              <h3 className="h3">{s.name}</h3>
              <p>{s.description}</p>
              <div className="flagcard__foot">
                <span>{price(s)}</span>
                <span className="flagcard__turn">{s.turnaround}</span>
              </div>
            </button>
          ))}
        </ScrubRail>
      </section>

      {/* filter grid */}
      <section className="section tight">
        <div className="container">
          <div className="filters">
            <div className="filters__tabs filters__tabs--wrap">
              {CATS.map((c) => (
                <button key={c} className={`chip ${cat === c ? 'chip--on' : ''}`} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
            <div className="filters__right">
              <label className="search">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <input placeholder="Search services…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search services" />
              </label>
              <CurrencyToggle />
            </div>
          </div>

          <p className="meta results-count">{list.length} service{list.length === 1 ? '' : 's'}</p>

          <div className="servicegrid">
            {list.map((s) => (
              <article className={`servicecard ${openDrawer === s.slug ? 'is-open' : ''}`} key={s.slug}>
                <div className="servicecard__head">
                  <span className="servicecard__cat">{s.sub}</span>
                  <h3 className="servicecard__name">{s.name}</h3>
                  <p className="servicecard__desc">{s.description}</p>
                </div>
                <div className="servicecard__meta">
                  <div>
                    <span className="meta">Starting from</span>
                    <strong>{price(s)}</strong>
                  </div>
                  <div className="servicecard__turn">
                    <span className="meta">Turnaround</span>
                    <strong>{s.turnaround}</strong>
                  </div>
                </div>
                <div className="servicecard__actions">
                  <button className="textlink" onClick={() => setOpenDrawer(openDrawer === s.slug ? null : s.slug)} aria-expanded={openDrawer === s.slug}>
                    {openDrawer === s.slug ? 'Hide details' : 'Learn more'}
                  </button>
                  <button className="btn btn--primary servicecard__req" onClick={() => goRequest(s)}>
                    <span>Request</span>
                    <span className="arrow">
                      <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                        <path d="M4 12L12 4M12 4H5M12 4V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                </div>
                <div className="servicecard__drawer">
                  <div className="servicecard__drawer-inner">
                    <div>
                      <span className="meta">What's included</span>
                      <ul>
                        {s.includes.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="meta">Deliverables</span>
                      <ul>
                        {s.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* trust + stats */}
      <section className="section tight bg-mint">
        <div className="container">
          <div className="trustrow">
            {[
              ['Secure Upload', 'SSL encrypted'],
              ['Confidential', 'NDA available'],
              ['PhD-level Team', 'Reviewed by experts'],
              ['Quality Reviewed', 'Before every delivery'],
            ].map(([t, s]) => (
              <div className="trustrow__item" key={t}>
                <ShieldIcon />
                <div>
                  <strong>{t}</strong>
                  <span>{s}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 56 }}>
            <StatRow
              items={[
                { value: 500, suffix: '+', label: 'Projects' },
                { value: 98, suffix: '%', label: 'Client Satisfaction' },
                { value: 24, suffix: 'h', label: 'Avg Response' },
                { value: 50, suffix: '+', label: 'Research Publications' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container center">
          <h2 className="h2">Have data ready to analyse?</h2>
          <p className="lead" style={{ margin: '14px auto 28px', maxWidth: 520 }}>
            Upload your dataset and get a tailored quote and timeline within 24 hours.
          </p>
          <div className="cta-band__btns">
            <Button onClick={() => nav('/services/request?mode=quote')} variant="primary">
              Upload Data
            </Button>
            <Link to="/contact" className="btn btn--ghost">
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B52C9" strokeWidth="1.5" aria-hidden>
    <path d="M12 3l7 2.5V11c0 5-3.5 8-7 9.5C8.5 19 5 16 5 11V5.5L12 3z" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
