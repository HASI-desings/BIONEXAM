import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Helix from '../three/Helix';
import PhotoTrail from '../components/PhotoTrail';
import ScrubRail from '../components/ScrubRail';
import { Button, Eyebrow, Seo, RevealLines } from '../components/ui';
import { SectionHead, StatRow, Marquee, ScrubStatement } from '../components/sections';
import { CourseCard, EnrollModal } from '../components/course';
import { CallbackForm } from '../components/forms';
import { CurrencyToggle } from '../lib/currency';
import { useLineReveal, useRise } from '../lib/motion';
import coursesData from '../data/courses.json';
import mentors from '../data/mentors.json';
import type { Course, Mentor } from '../data/types';
import { useState } from 'react';

const courses = coursesData as Course[];
const featuredSlugs = [
  'genome-annotation',
  'drug-designing-and-molecular-docking',
  'vaccine-designing-immunoinformatics',
  'machine-learning-for-bioinformatics',
  'rna-sequencing',
  'basic-bioinformatics',
];

const offerings = [
  { n: '01', title: 'Professional Courses', body: 'Beginner to advanced bioinformatics, built by researchers, with projects and certificates.', to: '/courses', variant: 'butter', img: null },
  { n: '02', title: 'Research Services', body: 'Analysis, data interpretation and consultation for theses, manuscripts and applied projects.', to: '/services', variant: 'image', img: '/images/card-research.webp' },
  { n: '03', title: 'Live Webinars', body: 'Sessions with academic and research professionals on the latest breakthroughs.', to: '/webinars', variant: 'teal', img: null },
  { n: '04', title: 'Thesis & Research Support', body: 'Writing, formatting, citations, proofreading and analysis workflows.', to: '/services', variant: 'image', img: '/images/card-thesis.webp' },
  { n: '05', title: 'Career Guidance', body: 'Counseling, scholarship consultancy, CV writing and mentorship.', to: '/careers', variant: 'image', img: '/images/card-career.webp' },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useLineReveal<HTMLHeadingElement>();
  const offerRef = useRise<HTMLDivElement>();
  const [enroll, setEnroll] = useState<Course | null>(null);

  const featured = featuredSlugs.map((s) => courses.find((c) => c.slug === s)).filter(Boolean) as Course[];

  return (
    <>
      <Seo title="BioNexam — Your nexus for bioinformatics solutions" description="Pakistan's leading bioinformatics education and research-services platform. Training, in-silico analysis and mentorship, open to everyone through need-based contributions." path="/" />

      {/* ---------------- HERO ---------------- */}
      <section className="hero" ref={heroRef}>
        <Helix orientation="hero" fadeOnScroll bias="24%" />
        <PhotoTrail containerRef={heroRef} />
        <div className="container hero__inner">
          <Eyebrow>Pakistan's leading bioinformatics education platform</Eyebrow>
          <h1 className="h1 hero__title" ref={titleRef}>
            <RevealLines lines={['Your nexus for', 'bioinformatics', 'solutions']} />
          </h1>
          <p className="lead hero__intro">
            Join BioNexam, a project of the Naveed-e-Pakistan welfare organisation, to learn, research and innovate —
            bioinformatics training, in-silico analysis and collaborative opportunities that bridge biology with
            computation, open to everyone through need-based contributions.
          </p>

          <div className="hero__foot">
            <div className="hero__cta">
              <p className="hero__trust">Trusted by 2,000+ students across Pakistan</p>
              <hr className="hr" />
              <div className="hero__buttons">
                <Button to="/courses" variant="primary">
                  Explore Our Courses
                </Button>
                <Button to="/contact" variant="butter" arrow={false}>
                  Get Free Consultation
                </Button>
                <Link to="/webinars" className="textlink">
                  Join Live Webinar →
                </Link>
              </div>
            </div>
            <nav className="hero__links" aria-label="Quick links">
              {[
                ['Courses', '/courses'],
                ['Research Services', '/services'],
                ['Live Webinars', '/webinars'],
                ['Career Guidance', '/careers'],
                ['Thesis Support', '/services'],
              ].map(([l, to]) => (
                <Link key={l} to={to}>
                  {l}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="hero__scroll" aria-hidden>
          <span>Scroll</span>
          <span className="hero__scroll-line" />
        </div>
      </section>

      {/* ---------------- STATEMENT ---------------- */}
      <section className="section tight statement-sec">
        <div className="container center">
          <Eyebrow center>Why BioNexam</Eyebrow>
          <ScrubStatement
            className="statement-sec__text"
            text="Where biology meets computation, and data turns into discovery."
          />
          <div className="statement-sec__pills">
            <Link to="/about#experts" className="pill">
              Meet our experts
            </Link>
            <Link to="/services" className="pill">
              How we work
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="section tight">
        <div className="container">
          <StatRow
            items={[
              { value: 2000, suffix: '+', label: 'Students Trained' },
              { value: 51, label: 'Training Modules' },
              { value: 500, suffix: '+', label: 'Projects Completed' },
              { value: 98, suffix: '%', label: 'Success Rate' },
            ]}
          />
        </div>
      </section>

      {/* ---------------- WHAT WE OFFER: SCRUB RAIL ---------------- */}
      <section className="section offer">
        <div className="container">
          <SectionHead
            eyebrow="What we offer"
            title="Everything your research needs, under one roof"
            aside={
              <p className="lead">
                From your first sequence alignment to a published paper: training, analysis and mentorship in one place.
              </p>
            }
          />
        </div>
        <ScrubRail count={offerings.length}>
          {offerings.map((o) => (
            <Link to={o.to} className={`offercard offercard--${o.variant}`} key={o.n}>
              {o.img && <img className="offercard__img" src={o.img} alt="" width={420} height={520} loading="lazy" />}
              <span className="offercard__num">{o.n}</span>
              <div className="offercard__body">
                <h3 className="h3">{o.title}</h3>
                <p>{o.body}</p>
              </div>
              <span className="offercard__go" aria-hidden>
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none">
                  <path d="M4 12L12 4M12 4H5M12 4V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </ScrubRail>
      </section>

      {/* ---------------- FULL-WIDTH IMAGE REVEAL ---------------- */}
      <ImageReveal />

      {/* ---------------- ABOUT PREVIEW ---------------- */}
      <section className="section bg-mint about-preview">
        <div className="container about-preview__grid">
          <div className="about-preview__left">
            <Eyebrow>About BioNexam</Eyebrow>
            <div className="about-preview__stats" ref={offerRef}>
              {[
                ['5+', 'Years of practice'],
                ['9', 'Countries in our team'],
                ['29+', 'University mentors'],
                ['44', 'Research services'],
              ].map(([n, l]) => (
                <div data-rise key={l} className="minstat">
                  <strong>{n}</strong>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-preview__right">
            <ScrubStatement text="For over five years BioNexam has helped students and researchers turn complex biological data into theses, manuscripts and published research, with an international team working in labs from Germany to Malaysia." />
            <div className="about-preview__btns">
              <Button to="/about" variant="primary">
                Learn more about us
              </Button>
              <Button to="/services" variant="ghost" arrow={false}>
                Explore services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FEATURED COURSES ---------------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Featured trainings"
            title="Courses our students love"
            aside={<CurrencyToggle />}
          />
          <div className="coursegrid coursegrid--3">
            {featured.map((c, i) => (
              <CourseCard course={c} key={c.slug} onEnroll={setEnroll} accent={i === 1 || i === 4} />
            ))}
          </div>
          <div className="center" style={{ marginTop: 40 }}>
            <Button to="/courses" variant="butter" arrow={false}>
              View all 51 modules
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------- MENTOR MARQUEE ---------------- */}
      <section className="section tight mentormar">
        <div className="container">
          <Eyebrow>Backed by academia</Eyebrow>
        </div>
        <Marquee
          speed={60}
          items={mentors as Mentor[]}
          render={(mentor, k) => (
            <span className="mentorchip" key={k}>
              <strong>{mentor.name}</strong>
              <span>{mentor.affiliation}</span>
            </span>
          )}
        />
      </section>

      {/* ---------------- CTA / CONTACT SHEET ---------------- */}
      <section className="section cta-sheet">
        <Helix orientation="vertical" bias="-28%" opacity={0.7} />
        <div className="container cta-sheet__grid">
          <div className="cta-sheet__left">
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="h2">Not sure where to start? Ask us.</h2>
            <p className="lead">
              Leave your details and our team will reply within 24 hours with a free consultation on the right course or
              service for you.
            </p>
            <ul className="cta-sheet__points">
              <li>Free, no-obligation consultation</li>
              <li>Need-based contributions available</li>
              <li>Replies within 24 hours</li>
            </ul>
          </div>
          <div className="cta-sheet__right">
            <h3 className="h3">Request a call back</h3>
            <CallbackForm />
          </div>
        </div>
      </section>

      <EnrollModal course={enroll} onClose={() => setEnroll(null)} />
    </>
  );
}

/* full-width rounded image that expands + inner parallax on scroll */
import { useEffect } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
function ImageReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const frame = el.querySelector('.imgreveal__frame');
    const img = el.querySelector('.imgreveal__img');
    const ctx = gsap.context(() => {
      gsap.fromTo(frame, { clipPath: 'inset(0 12% 0 12% round 24px)' }, { clipPath: 'inset(0 0% 0 0% round 24px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 25%', scrub: true } });
      gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 40%', scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section className="section tight imgreveal" ref={ref}>
      <div className="container">
        <div className="imgreveal__frame">
          <img className="imgreveal__img" src="/images/lab-wide.webp" alt="Researchers collaborating in a modern bioinformatics laboratory" width={2000} height={1120} loading="lazy" />
          <div className="imgreveal__cap">
            <span className="eyebrow" style={{ color: '#DDEBB0' }}>Research in motion</span>
            <p>From wet-lab samples to computational insight — one connected workflow.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
