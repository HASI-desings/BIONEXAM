import { useState } from 'react';
import { Seo, Eyebrow } from '../components/ui';
import { ArrowUR } from '../components/ui';
import { submitForm, isEmail } from '../lib/submit';

const CATS = [
  ['Analysis Help', 'Stuck on a pipeline or a tool? Ask the community.'],
  ['Study Group', 'Find peers taking the same courses and projects.'],
  ['Showcase', 'Share results, posters and publications.'],
];

export default function Forum() {
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setErr('Enter a valid email');
      return;
    }
    setErr('');
    setBusy(true);
    await submitForm({ formName: 'Forum waitlist', fields: { Email: email } });
    setBusy(false);
    setOk(true);
  };

  return (
    <>
      <Seo title="Community Forum — BioNexam" description="The BioNexam community forum is launching soon — a place to ask analysis questions, form study groups and showcase research. Join the waitlist." path="/community/forum" />

      <section className="pagehero pagehero--compact">
        <div className="container pagehero__inner">
          <Eyebrow>Community · Forum</Eyebrow>
          <h1 className="h1">Community forum, launching soon</h1>
          <p className="lead" style={{ maxWidth: 520 }}>
            A dedicated space to ask questions, find study partners and share your work with fellow researchers.
          </p>
          <form className="waitlist" onSubmit={submit} noValidate>
            {ok ? (
              <p className="waitlist__done">✓ You're on the waitlist — we'll email you when it opens.</p>
            ) : (
              <>
                <div className={`field ${err ? 'field--error' : ''}`}>
                  <input placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
                  <span className="focusline" />
                  {err && <span className="err">{err}</span>}
                </div>
                <button className="btn btn--primary" type="submit" disabled={busy}>
                  <span>{busy ? 'Joining…' : 'Join waitlist'}</span>
                  <span className="arrow">
                    <ArrowUR />
                  </span>
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="forumgrid">
            {CATS.map(([t, b], i) => (
              <article className={`forumcard ${i === 1 ? 'forumcard--accent' : ''}`} key={t}>
                <span className="forumcard__tag">Preview</span>
                <h3 className="h3">{t}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
