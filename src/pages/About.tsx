import { useState } from 'react';
import Helix from '../three/Helix';
import WorldMap from '../components/WorldMap';
import DragRail, { initials } from '../components/DragRail';
import { Seo, Eyebrow, Button, RevealLines } from '../components/ui';
import { SectionHead, StatRow, Marquee, ScrubStatement } from '../components/sections';
import { EXPERTISE_ICONS } from '../components/icons';
import { useLineReveal, useRise } from '../lib/motion';
import team from '../data/team.json';
import mentors from '../data/mentors.json';
import type { Mentor, Person } from '../data/types';

const EXPERTISE = [
  ['Genomics & Transcriptomics', 'Advanced analysis of genetic data and gene expression patterns'],
  ['Structural Biology', 'Molecular docking and computational drug discovery'],
  ['AI & Machine Learning', 'ANN, CNN and Python-driven computational pipelines'],
  ['Vaccine Design', 'Computational approaches to vaccine development and optimization'],
  ['Molecular Dynamics', 'MD simulations and MATLAB-based modeling'],
  ['Nanoinformatics', 'Predictive, optimized solutions for nanoscale research'],
  ['Drug Design & Discovery', 'QSAR modeling, pharmacophore analysis, computational screening'],
  ['Thesis & Research Support', 'Research writing, formatting, citations, analysis workflow'],
  ['Web Development & Hosting', 'Website creation, domain setup, hosting and deployment'],
];
const accent = (i: number) => (i % 3 === 0 ? 'teal' : i % 3 === 1 ? 'butter' : 'white');

export default function About() {
  const titleRef = useLineReveal<HTMLHeadingElement>();
  const gridRef = useRise<HTMLDivElement>();
  const [showMore, setShowMore] = useState(false);
  const half = Math.ceil((mentors as Mentor[]).length / 2);

  return (
    <>
      <Seo title="About — BioNexam" description="BioNexam, a project of the Naveed-e-Pakistan welfare organisation, connects life sciences with data-driven insight through an international team spanning nine countries." path="/about" />

      <section className="pagehero">
        <Helix orientation="vertical" bias="30%" opacity={0.5} />
        <div className="container pagehero__inner">
          <Eyebrow>About us</Eyebrow>
          <h1 className="h1" ref={titleRef}>
            <RevealLines lines={['Where biology meets', 'innovation']} />
          </h1>
        </div>
      </section>

      {/* who we are */}
      <section className="section tight">
        <div className="container center" style={{ maxWidth: 940 }}>
          <Eyebrow center>Who we are</Eyebrow>
          <ScrubStatement text="BioNexam, a project of the Naveed-e-Pakistan welfare organisation, connects life sciences with data-driven insight. We give the scientific community computational tools that simplify data, improve decisions and drive innovation in healthcare and research." />
        </div>
      </section>

      {/* expertise grid */}
      <section className="section tight">
        <div className="container">
          <SectionHead eyebrow="Our expertise" title="Nine disciplines, one team" />
          <div className="expertise" ref={gridRef}>
            {EXPERTISE.map(([title, body], i) => {
              const Icon = EXPERTISE_ICONS[i + 1];
              return (
                <article data-rise className={`expcard expcard--${accent(i)}`} key={title}>
                  <span className="expcard__icon">
                    <Icon />
                  </span>
                  <h3 className="expcard__title">{title}</h3>
                  <p className="expcard__body">{body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* vision / mission */}
      <section className="section bg-mint">
        <div className="container vm">
          <article className="vmcard vmcard--teal">
            <Eyebrow>Our vision</Eyebrow>
            <p className="statement">Empowering researchers through AI-driven bioinformatics and research solutions.</p>
            <span className="vmcard__sub">Shaping the future of bioinformatics and healthcare innovation.</span>
          </article>
          <article className="vmcard vmcard--light">
            <Eyebrow>Our mission</Eyebrow>
            <p className="statement">
              Providing accessible, high-quality bioinformatics services, AI-based data analysis and trainings that
              enable researchers to translate data into discovery.
            </p>
            <span className="vmcard__sub">Turning biological complexity into clarity.</span>
          </article>
        </div>
      </section>

      {/* our story + world map */}
      <section className="section story">
        <div className="container">
          <div className="story__grid">
            <div>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="h2 story__title">An international team, five years in the making</h2>
              <p className="lead">
                For over five years we have supported hundreds of students and researchers with theses, manuscripts and
                projects. Our team works across Germany, Australia, China, Pakistan, New Zealand, the USA, KSA, Malaysia
                and the UK, and has contributed to hundreds of research articles.
              </p>
              <div className="story__stats">
                <StatRow
                  items={[
                    { value: 2000, suffix: '+', label: 'Students Trained' },
                    { value: 500, suffix: '+', label: 'Projects Completed' },
                  ]}
                />
              </div>
            </div>
            <div className="story__map">
              <WorldMap />
              <p className="meta story__map-cap">9 countries · one connected research network</p>
            </div>
          </div>
        </div>
      </section>

      {/* leadership drag rail */}
      <section className="section tight bg-ink leadership">
        <div className="container">
          <SectionHead eyebrow="Leadership team" title={<span style={{ color: '#fff' }}>The people steering BioNexam</span>} aside={<span className="meta" style={{ color: '#9fb0ad' }}>Drag to explore →</span>} />
        </div>
        <DragRail className="leadrail">
          {(team.leadership as Person[]).map((p) => (
            <article className="leadcard" key={p.name}>
              <span className="leadcard__mono" aria-hidden>
                {initials(p.name)}
              </span>
              <div className="leadcard__body">
                <strong>{p.name}</strong>
                <span className="leadcard__role">{p.role}</span>
                <p>{p.blurb}</p>
              </div>
            </article>
          ))}
        </DragRail>
      </section>

      {/* meet our experts */}
      <section className="section" id="experts">
        <div className="container">
          <SectionHead eyebrow="Meet our experts" title="The researchers behind your results" />
          <div className="expertsgrid">
            {(team.experts as Person[]).map((p) => (
              <article className="personcard" key={p.name}>
                <span className="personcard__mono" aria-hidden>
                  {initials(p.name)}
                </span>
                <strong>{p.name}</strong>
                <span>{p.role}</span>
                <p>{p.blurb}</p>
              </article>
            ))}
          </div>
          <div className={`expertsmore ${showMore ? 'is-open' : ''}`}>
            <div className="expertsmore__inner">
              <p className="lead center" style={{ maxWidth: 560, margin: '0 auto' }}>
                Our research bench keeps growing. New experts across genomics, structural biology and AI are joining the
                team — profiles will appear here soon.
              </p>
            </div>
          </div>
          <div className="center" style={{ marginTop: 28 }}>
            <button className="btn btn--ghost" onClick={() => setShowMore((s) => !s)} aria-expanded={showMore}>
              {showMore ? 'Show less' : 'Show more'}
            </button>
          </div>
        </div>
      </section>

      {/* mentors 2-row marquee */}
      <section className="section tight bg-mint">
        <div className="container">
          <SectionHead eyebrow="Our mentors" title="Backed by academia across the region" />
        </div>
        <div className="mentors2">
          <Marquee
            speed={70}
            items={(mentors as Mentor[]).slice(0, half)}
            render={(mentor, k) => (
              <span className="mentorchip mentorchip--light" key={k}>
                <strong>{mentor.name}</strong>
                <span>{mentor.affiliation}</span>
              </span>
            )}
          />
          <Marquee
            speed={70}
            reverse
            items={(mentors as Mentor[]).slice(half)}
            render={(mentor, k) => (
              <span className="mentorchip mentorchip--light" key={k}>
                <strong>{mentor.name}</strong>
                <span>{mentor.affiliation}</span>
              </span>
            )}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-band">
        <div className="container center">
          <h2 className="h2">Join us in shaping the future of bioinformatics</h2>
          <div className="cta-band__btns" style={{ marginTop: 28 }}>
            <Button to="/services" variant="primary">
              Explore Our Services
            </Button>
            <Button to="/contact?subject=collaboration" variant="ghost" arrow={false}>
              Collaborate With Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
