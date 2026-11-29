import { Seo, Eyebrow } from '../components/ui';
import { CareersForm } from '../components/forms';
import { useRise } from '../lib/motion';

const CARDS = [
  ['Career Counseling', 'One-to-one guidance on bioinformatics and research careers.'],
  ['Internships', 'Hands-on project experience with our research team.'],
  ['Scholarship Consultancy', 'Support for international scholarship applications.'],
  ['CV & Resume Writing', 'Clean, professional academic and research CVs.'],
];
const AREAS = ['Bioinformatics Research', 'Data Analysis', 'AI / Machine Learning', 'Academic Writing', 'Internship', 'Other'];

export default function Careers() {
  const ref = useRise<HTMLDivElement>();
  return (
    <>
      <Seo title="Careers & Internships — BioNexam" description="Build your career in computational biology — counseling, internships, scholarship consultancy and CV writing. Express your interest and we'll be in touch." path="/careers" />

      <section className="pagehero">
        <div className="container pagehero__inner">
          <Eyebrow>Careers & internships</Eyebrow>
          <h1 className="h1">Build your career in computational biology</h1>
          <p className="lead" style={{ maxWidth: 540 }}>
            Guidance, experience and mentorship to help you take the next step in bioinformatics and research.
          </p>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="careercards" ref={ref}>
            {CARDS.map(([t, b], i) => (
              <article data-rise className={`careercard ${i === 1 ? 'careercard--accent' : ''}`} key={t}>
                <span className="careercard__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{t}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight bg-mint">
        <div className="container careers-open">
          <div className="careers-open__left">
            <Eyebrow>Open positions</Eyebrow>
            <h2 className="h2">No open roles right now</h2>
            <p className="lead">
              We're not actively hiring at the moment — but we're always glad to meet talented people. Express your
              interest and we'll reach out when a matching opportunity opens.
            </p>
          </div>
          <div className="careers-open__form card">
            <h3 className="h3">Express your interest</h3>
            <CareersForm areas={AREAS} />
          </div>
        </div>
      </section>
    </>
  );
}
