import { useEffect, useRef } from 'react';
import { Seo, Eyebrow, Button } from '../components/ui';
import { StatRow } from '../components/sections';
import { ScrubStatement } from '../components/sections';
import { useRise, gsap, prefersReducedMotion } from '../lib/motion';
import ceoPhoto from '../assets/ceo.webp';

const TIMELINE = [
  ['2018–23', 'Academic Foundation', 'Biotechnology and molecular biology'],
  ['2020–25', 'Research Excellence', 'Computational biology and bioinformatics'],
  ['2022–25', 'Teaching & Mentorship', '500+ students guided'],
  ['2025', 'Leadership & Innovation', 'Pursuing a PhD while leading BioNexam as CEO'],
];
const ACHIEVEMENTS = [
  ['4+', 'Years Experience'],
  ['17+', 'Publications'],
  ['Team', 'Leadership'],
  ['Industry', 'Recognition'],
];

export default function Ceo() {
  const riseRef = useRise<HTMLDivElement>();
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el || prefersReducedMotion()) return;
    const line = el.querySelector('.timeline__progress');
    const items = el.querySelectorAll('.timeline__item');
    const ctx = gsap.context(() => {
      gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: el, start: 'top 60%', end: 'bottom 70%', scrub: true } });
      items.forEach((it) => gsap.fromTo(it, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: it, start: 'top 82%' } }));
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Seo title="Meet our CEO — BioNexam" description="Mr. Muhammad Waseem, CEO of BioNexam — driving innovation in bioinformatics education and empowering the next generation of computational biologists." path="/ceo" />

      <section className="pagehero ceo-hero">
        <div className="container pagehero__inner">
          <Eyebrow>Leadership</Eyebrow>
          <h1 className="h1">Meet our visionary leader</h1>
          <p className="lead" style={{ maxWidth: 560 }}>
            Driving innovation in bioinformatics education and empowering the next generation of computational
            biologists.
          </p>
          <div style={{ marginTop: 40 }}>
            <StatRow
              items={[
                { value: 4, suffix: '+', label: 'Years Experience' },
                { value: 500, suffix: '+', label: 'Students Mentored' },
                { value: 17, suffix: '+', label: 'Publications' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* profile + quote */}
      <section className="section tight">
        <div className="container ceo-profile">
          <div className="ceo-portrait ceo-portrait--photo">
            <img
              className="ceo-portrait__img"
              src={ceoPhoto}
              alt="Mr. Muhammad Waseem, Chief Executive Officer of BioNexam"
              width={900}
              height={1020}
            />
            <div className="ceo-portrait__name">
              <strong>Mr. Muhammad Waseem</strong>
              <span>Chief Executive Officer</span>
            </div>
          </div>
          <div className="ceo-quote">
            <span className="ceo-quote__mark" aria-hidden>
              “
            </span>
            <ScrubStatement text="At BioNexam, we believe that the future of healthcare and scientific discovery lies in the intersection of biology and computational intelligence. Our mission is to democratize access to world-class bioinformatics education and empower researchers worldwide to unlock the mysteries of life through data-driven approaches." />
          </div>
        </div>
      </section>

      {/* bio */}
      <section className="section tight bg-mint">
        <div className="container ceo-bio">
          <div>
            <Eyebrow>Biography</Eyebrow>
            <p className="lead">
              An accomplished academic and researcher in biotechnology and bioinformatics, currently pursuing a PhD. A
              Lecturer of Biotechnology who has mentored 500+ students, with 17+ scientific publications across
              molecular biology, computational bioinformatics, nanobiotechnology and microbiology. He leads BioNexam's
              fusion of wet-lab research with computational modeling.
            </p>
          </div>
          <div className="ceo-achieve" ref={riseRef}>
            {ACHIEVEMENTS.map(([n, l]) => (
              <div data-rise className="ceo-achieve__item" key={l}>
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="section">
        <div className="container">
          <Eyebrow>Career timeline</Eyebrow>
          <h2 className="h2" style={{ marginBottom: 48 }}>
            A path built on research and teaching
          </h2>
          <div className="timeline" ref={timelineRef}>
            <span className="timeline__track" aria-hidden>
              <span className="timeline__progress" />
            </span>
            {TIMELINE.map(([year, title, body]) => (
              <div className="timeline__item" key={title}>
                <span className="timeline__dot" aria-hidden />
                <span className="timeline__year">{year}</span>
                <h3 className="h3">{title}</h3>
                <p className="lead">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container center">
          <h2 className="h2">Connect with our CEO</h2>
          <p className="lead" style={{ margin: '14px auto 28px', maxWidth: 480 }}>
            Interested in collaboration, mentorship or a partnership? Schedule a conversation.
          </p>
          <Button to="/contact?subject=meeting" variant="primary">
            Schedule a Meeting
          </Button>
        </div>
      </section>
    </>
  );
}
