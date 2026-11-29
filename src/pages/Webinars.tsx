import { Seo, Eyebrow } from '../components/ui';
import { StatRow } from '../components/sections';
import { InterestForm } from '../components/forms';

const TOPICS = ['Genomics', 'Drug Discovery', 'AI in Biology', 'Structural Biology', 'Vaccine Design', 'Careers', 'Thesis Support'];
const STEPS = [
  ['Register', 'Tell us the topics you care about'],
  ['Get the link', 'We email the join link before each session'],
  ['Attend live', 'Learn from researchers, ask questions'],
  ['Get recordings', 'Replays sent to every attendee'],
];

export default function Webinars() {
  return (
    <>
      <Seo title="Live Webinars — BioNexam" description="Live bioinformatics sessions with the researchers doing the work. Register your interest and get notified of upcoming webinars by email." path="/webinars" />

      <section className="pagehero">
        <div className="container pagehero__inner">
          <Eyebrow>Live webinars</Eyebrow>
          <h1 className="h1">Live sessions with the people doing the research</h1>
          <div style={{ marginTop: 40 }}>
            <StatRow items={[{ value: 500, suffix: '+', label: 'Live webinars hosted' }]} />
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container webinars">
          <div className="webinars__empty card">
            <span className="pulse" aria-hidden />
            <h2 className="h3">Next sessions are being scheduled</h2>
            <p className="lead">
              Upcoming sessions are announced on LinkedIn and by email. Register your interest and you'll be first to
              know.
            </p>
            <a className="textlink" href="https://www.linkedin.com/company/bionexam/" target="_blank" rel="noopener noreferrer">
              Follow us on LinkedIn →
            </a>
          </div>
          <div className="webinars__form card">
            <h3 className="h3">Register your interest</h3>
            <InterestForm topics={TOPICS} formName="Webinar interest" label="Register interest" />
          </div>
        </div>
      </section>

      <section className="section tight bg-mint">
        <div className="container">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="h2" style={{ marginBottom: 44 }}>
            Four simple steps
          </h2>
          <div className="steps">
            {STEPS.map(([t, b], i) => (
              <div className="stepcard" key={t}>
                <span className="stepcard__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{t}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
