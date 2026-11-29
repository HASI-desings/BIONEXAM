import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo, Eyebrow, Button } from '../components/ui';
import { Field } from '../components/course';
import { submitForm, required, isEmail } from '../lib/submit';
import servicesData from '../data/services.json';
import type { Service } from '../data/types';

const services = servicesData as Service[];
const PRIORITY = ['Standard', 'Moderate', 'Urgent'];
const BUDGETS = [
  'PKR 3k–5k ($11–18)',
  'PKR 5k–10k ($18–35)',
  'PKR 10k–15k ($35–53)',
  'PKR 15k–30k ($53–106)',
  'PKR 30k–50k ($106–177)',
  'PKR 50k–100k ($177–350)',
  'PKR 100k+ ($350+)',
];

export default function ServiceRequest() {
  const [params] = useSearchParams();
  const serviceSlug = params.get('service') || '';
  const mode = params.get('mode') || '';
  const service = services.find((s) => s.slug === serviceSlug);

  const [f, setF] = useState({
    name: '',
    email: '',
    phone: '',
    org: '',
    title: '',
    description: '',
    priority: 'Standard',
    start: '',
    budget: '',
    requirements: '',
    nda: false,
  });
  const [file, setFile] = useState('');
  const [e, setE] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const set = (k: string, v: string | boolean) => setF((s) => ({ ...s, [k]: v }));

  const onFile = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const sel = ev.target.files?.[0];
    if (!sel) return;
    if (sel.size > 25 * 1024 * 1024) {
      setE((s) => ({ ...s, file: 'File must be under 25 MB' }));
      return;
    }
    const okType = /\.(zip|csv|txt|fasta|fastq|pdf|docx?|xlsx?|gz|vcf|gff3?)$/i.test(sel.name);
    if (!okType) {
      setE((s) => ({ ...s, file: 'Unsupported file type' }));
      return;
    }
    setE((s) => ({ ...s, file: '' }));
    setFile(sel.name);
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (!required(f.name)) er.name = 'Required';
    if (!isEmail(f.email)) er.email = 'Enter a valid email';
    if (!required(f.title)) er.title = 'Required';
    if (!required(f.description)) er.description = 'Please describe your project';
    setE((s) => ({ ...er, file: s.file }));
    if (Object.keys(er).length) {
      document.querySelector('.field--error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setBusy(true);
    await submitForm({
      formName: `Service request${service ? ` — ${service.name}` : mode === 'quote' ? ' — Quote' : ''}`,
      fields: {
        Service: service?.name || '(general)',
        Name: f.name,
        Email: f.email,
        Phone: f.phone,
        Organization: f.org,
        'Project title': f.title,
        'Project description': f.description,
        Priority: f.priority,
        'Preferred start': f.start,
        'Budget range': f.budget,
        'Specific requirements': f.requirements,
        Attachment: file || '(none)',
        'NDA required': f.nda ? 'Yes' : 'No',
      },
    });
    setBusy(false);
    setOk(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Seo title="Request a Service — BioNexam" description="Tell us about your project and get a tailored quote and timeline within 24 hours. Secure upload, NDA available." path="/services/request" />

      <section className="pagehero pagehero--compact">
        <div className="container pagehero__inner">
          <div className="breadcrumb">
            <Link to="/services">Services</Link> <span>/</span> <span>Request</span>
          </div>
          <Eyebrow>{mode === 'quote' ? 'Request a quote' : 'Request a service'}</Eyebrow>
          <h1 className="h1">{service ? service.name : 'Tell us about your project'}</h1>
          {service && <p className="lead">{service.description} · Typical turnaround {service.turnaround}.</p>}
        </div>
      </section>

      <section className="section tight">
        <div className="container requestwrap">
          {ok ? (
            <div className="requestsuccess card">
              <span className="tick" aria-hidden>
                <svg width="30" height="30" viewBox="0 0 26 26" fill="none">
                  <path d="M6 13.5l4.5 4.5L20 8" stroke="#145E5A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h2 className="h2">Request received</h2>
              <p className="lead">
                Thank you — our team will review your project and reply within 24 hours with a precise quote and
                timeline. Nothing is charged until you approve.
              </p>
              <div className="cta-band__btns">
                <Button to="/services" variant="primary">
                  Browse more services
                </Button>
                <Link to="/" className="btn btn--ghost">
                  Back home
                </Link>
              </div>
            </div>
          ) : (
            <form className="requestform card" onSubmit={submit} noValidate>
              <div className="form-2col">
                <Field label="Full name *" error={e.name}>
                  <input value={f.name} onChange={(ev) => set('name', ev.target.value)} />
                </Field>
                <Field label="Email *" error={e.email}>
                  <input type="email" value={f.email} onChange={(ev) => set('email', ev.target.value)} />
                </Field>
              </div>
              <div className="form-2col">
                <Field label="Phone">
                  <input value={f.phone} onChange={(ev) => set('phone', ev.target.value)} />
                </Field>
                <Field label="Organization / Institution">
                  <input value={f.org} onChange={(ev) => set('org', ev.target.value)} />
                </Field>
              </div>
              <Field label="Project title *" error={e.title}>
                <input value={f.title} onChange={(ev) => set('title', ev.target.value)} />
              </Field>
              <Field label="Project description *" error={e.description}>
                <textarea rows={4} value={f.description} onChange={(ev) => set('description', ev.target.value)} />
              </Field>
              <div className="form-2col">
                <Field label="Priority">
                  <select value={f.priority} onChange={(ev) => set('priority', ev.target.value)}>
                    {PRIORITY.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Preferred start date">
                  <input type="date" value={f.start} onChange={(ev) => set('start', ev.target.value)} />
                </Field>
              </div>
              <Field label="Budget range">
                <select value={f.budget} onChange={(ev) => set('budget', ev.target.value)}>
                  <option value="">Select a range</option>
                  {BUDGETS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Field>
              <Field label="Specific requirements">
                <textarea rows={3} value={f.requirements} onChange={(ev) => set('requirements', ev.target.value)} />
              </Field>

              <div className={`field uploadfield ${e.file ? 'field--error' : ''}`}>
                <label>Attach data (max 25 MB)</label>
                <label className="upload">
                  <input type="file" onChange={onFile} />
                  <span className="upload__icon" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                      <path d="M9 12V3M5.5 6.5L9 3l3.5 3.5M3 13.5h12" />
                    </svg>
                  </span>
                  <span>{file || 'Choose a file — FASTA, CSV, ZIP, PDF, DOCX…'}</span>
                </label>
                {e.file && <span className="err">{e.file}</span>}
              </div>

              <label className="checkline">
                <input type="checkbox" checked={f.nda} onChange={(ev) => set('nda', ev.target.checked)} />
                <span>I require a signed NDA before sharing data</span>
              </label>

              <button className="btn btn--primary requestform__submit" type="submit" disabled={busy}>
                <span>{busy ? 'Submitting…' : 'Submit request'}</span>
                <span className="arrow">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                    <path d="M4 12L12 4M12 4H5M12 4V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              <p className="meta requestform__note">
                🔒 Your data is handled confidentially. We reply within 24 hours — nothing is charged until you approve a
                quote.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
