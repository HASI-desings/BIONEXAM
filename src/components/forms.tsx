import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Field } from './course';
import { ArrowUR } from './ui';
import { submitForm, required, isEmail, isPhone } from '../lib/submit';

function Success({ title, msg }: { title: string; msg: string }) {
  return (
    <div className="formsuccess">
      <span className="tick" aria-hidden>
        <svg width="24" height="24" viewBox="0 0 26 26" fill="none">
          <path d="M6 13.5l4.5 4.5L20 8" stroke="#1B52C9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h3 className="h3">{title}</h3>
      <p className="lead">{msg}</p>
    </div>
  );
}

function SubmitBtn({ busy, label }: { busy: boolean; label: string }) {
  return (
    <button className="btn btn--primary" type="submit" disabled={busy}>
      <span>{busy ? 'Sending…' : label}</span>
      <span className="arrow">
        <ArrowUR />
      </span>
    </button>
  );
}

/* ---------- Request-a-callback (Home CTA) ---------- */
export function CallbackForm() {
  const [f, setF] = useState({ name: '', email: '', phone: '', interest: '', message: '' });
  const [e, setE] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (!required(f.name)) er.name = 'Required';
    if (!isEmail(f.email)) er.email = 'Enter a valid email';
    if (f.phone && !isPhone(f.phone)) er.phone = 'Enter a valid phone';
    setE(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    await submitForm({ formName: 'Call-back request', fields: { Name: f.name, Email: f.email, Phone: f.phone, 'Interested in': f.interest, Message: f.message } });
    setBusy(false);
    setOk(true);
  };

  if (ok) return <Success title="Request received" msg="Thanks — our team will reply within 24 hours with your free consultation." />;

  return (
    <form className="callbackform card" onSubmit={submit} noValidate>
      <Field label="Full name" error={e.name}>
        <input value={f.name} onChange={(ev) => set('name', ev.target.value)} />
      </Field>
      <div className="form-2col">
        <Field label="Email" error={e.email}>
          <input type="email" value={f.email} onChange={(ev) => set('email', ev.target.value)} />
        </Field>
        <Field label="Phone" error={e.phone}>
          <input value={f.phone} onChange={(ev) => set('phone', ev.target.value)} />
        </Field>
      </div>
      <Field label="Interested in">
        <select value={f.interest} onChange={(ev) => set('interest', ev.target.value)}>
          <option value="">Select one</option>
          {['Course', 'Research Service', 'Webinar', 'Career Guidance', 'Other'].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </Field>
      <Field label="Message">
        <textarea value={f.message} onChange={(ev) => set('message', ev.target.value)} rows={3} />
      </Field>
      <p className="consent">
        By sending this you agree to our <Link to="/privacy">privacy policy</Link>.
      </p>
      <SubmitBtn busy={busy} label="Send Request" />
    </form>
  );
}

/* ---------- Contact page form ---------- */
const SUBJECTS = ['Collaboration Inquiry', 'Services & Pricing', 'Training Programs', 'Technical Support', 'Partnership', 'Meeting with CEO', 'Other'];
const SUBJECT_MAP: Record<string, string> = { collaboration: 'Collaboration Inquiry', meeting: 'Meeting with CEO' };

export function ContactForm({ presetSubject }: { presetSubject?: string }) {
  const initial = presetSubject ? SUBJECT_MAP[presetSubject] || '' : '';
  const [f, setF] = useState({ name: '', email: '', phone: '', subject: initial, message: '' });
  const [e, setE] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (!required(f.name)) er.name = 'Required';
    if (!isEmail(f.email)) er.email = 'Enter a valid email';
    if (!required(f.subject)) er.subject = 'Please choose a subject';
    if (!required(f.message)) er.message = 'Tell us a little about your enquiry';
    setE(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    await submitForm({ formName: `Contact — ${f.subject}`, fields: { Name: f.name, Email: f.email, Phone: f.phone, Subject: f.subject, Message: f.message } });
    setBusy(false);
    setOk(true);
  };

  if (ok) return <Success title="Message sent" msg="We typically respond within 24 hours. Thank you for reaching out to BioNexam." />;

  return (
    <form className="contactform" onSubmit={submit} noValidate>
      <div className="form-2col">
        <Field label="Full name" error={e.name}>
          <input value={f.name} onChange={(ev) => set('name', ev.target.value)} />
        </Field>
        <Field label="Email" error={e.email}>
          <input type="email" value={f.email} onChange={(ev) => set('email', ev.target.value)} />
        </Field>
      </div>
      <div className="form-2col">
        <Field label="Phone (optional)">
          <input value={f.phone} onChange={(ev) => set('phone', ev.target.value)} />
        </Field>
        <Field label="Subject" error={e.subject}>
          <select value={f.subject} onChange={(ev) => set('subject', ev.target.value)}>
            <option value="">Select a subject</option>
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Message" error={e.message}>
        <textarea value={f.message} onChange={(ev) => set('message', ev.target.value)} rows={5} />
      </Field>
      <SubmitBtn busy={busy} label="Send Message" />
    </form>
  );
}

/* ---------- Register interest (Webinars) ---------- */
export function InterestForm({ topics, label = 'Register interest', formName }: { topics: string[]; label?: string; formName: string }) {
  const [f, setF] = useState({ name: '', email: '' });
  const [picked, setPicked] = useState<string[]>([]);
  const [e, setE] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (!required(f.name)) er.name = 'Required';
    if (!isEmail(f.email)) er.email = 'Enter a valid email';
    setE(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    await submitForm({ formName, fields: { Name: f.name, Email: f.email, 'Topics of interest': picked.join(', ') } });
    setBusy(false);
    setOk(true);
  };

  if (ok) return <Success title="You're registered" msg="We'll email you the moment the next session is scheduled." />;

  return (
    <form className="interestform" onSubmit={submit} noValidate>
      <div className="form-2col">
        <Field label="Full name" error={e.name}>
          <input value={f.name} onChange={(ev) => setF((s) => ({ ...s, name: ev.target.value }))} />
        </Field>
        <Field label="Email" error={e.email}>
          <input type="email" value={f.email} onChange={(ev) => setF((s) => ({ ...s, email: ev.target.value }))} />
        </Field>
      </div>
      <div className="chipfield">
        <span className="chipfield__label">Topics of interest</span>
        <div className="chipfield__chips">
          {topics.map((t) => (
            <button type="button" key={t} className={`chip ${picked.includes(t) ? 'chip--on' : ''}`} onClick={() => toggle(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <SubmitBtn busy={busy} label={label} />
    </form>
  );
}

/* ---------- Express interest (Careers), with CV upload UI ---------- */
export function CareersForm({ areas }: { areas: string[] }) {
  const [f, setF] = useState({ name: '', email: '', area: '', message: '' });
  const [file, setFile] = useState<string>('');
  const [e, setE] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);

  const onFile = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      setE((s) => ({ ...s, file: 'File must be under 25 MB' }));
      return;
    }
    setE((s) => ({ ...s, file: '' }));
    setFile(file.name);
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (!required(f.name)) er.name = 'Required';
    if (!isEmail(f.email)) er.email = 'Enter a valid email';
    setE((s) => ({ ...er, file: s.file }));
    if (Object.keys(er).length) return;
    setBusy(true);
    await submitForm({ formName: 'Careers — express interest', fields: { Name: f.name, Email: f.email, 'Area of interest': f.area, CV: file || '(to be emailed)', Message: f.message } });
    setBusy(false);
    setOk(true);
  };

  if (ok) return <Success title="Thanks for your interest" msg="We'll keep your details on file and reach out when a matching opportunity opens." />;

  return (
    <form className="careersform" onSubmit={submit} noValidate>
      <div className="form-2col">
        <Field label="Full name" error={e.name}>
          <input value={f.name} onChange={(ev) => setF((s) => ({ ...s, name: ev.target.value }))} />
        </Field>
        <Field label="Email" error={e.email}>
          <input type="email" value={f.email} onChange={(ev) => setF((s) => ({ ...s, email: ev.target.value }))} />
        </Field>
      </div>
      <Field label="Area of interest">
        <select value={f.area} onChange={(ev) => setF((s) => ({ ...s, area: ev.target.value }))}>
          <option value="">Select an area</option>
          {areas.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </Field>
      <div className={`field uploadfield ${e.file ? 'field--error' : ''}`}>
        <label>Upload CV (PDF/DOC, max 25 MB)</label>
        <label className="upload">
          <input type="file" accept=".pdf,.doc,.docx" onChange={onFile} />
          <span className="upload__icon" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M9 12V3M5.5 6.5L9 3l3.5 3.5M3 13.5h12" />
            </svg>
          </span>
          <span>{file || 'Choose a file or drag it here'}</span>
        </label>
        {e.file && <span className="err">{e.file}</span>}
      </div>
      <Field label="Message">
        <textarea value={f.message} onChange={(ev) => setF((s) => ({ ...s, message: ev.target.value }))} rows={3} />
      </Field>
      <SubmitBtn busy={busy} label="Express interest" />
    </form>
  );
}
