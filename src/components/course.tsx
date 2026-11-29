import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Course } from '../data/types';
import { useCurrency } from '../lib/currency';
import { ArrowUR } from './ui';
import { submitForm, required, isEmail, isPhone } from '../lib/submit';

const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
    <path d="M7 1l1.8 3.7 4 .6-2.9 2.8.7 4L7 10.2 3.4 12.1l.7-4L1.2 5.3l4-.6L7 1z" />
  </svg>
);

export function CourseCard({ course, index, onEnroll, accent }: { course: Course; index?: number; onEnroll: (c: Course) => void; accent?: boolean }) {
  const { format } = useCurrency();
  return (
    <article className={`coursecard ${accent ? 'coursecard--accent' : ''}`}>
      <div className="coursecard__top">
        <span className={`level level--${course.level.toLowerCase()}`}>{course.level}</span>
        {course.isNew ? <span className="badge-new">New</span> : null}
      </div>

      <Link to={`/courses/${course.slug}`} className="coursecard__title h3">
        {course.title}
      </Link>
      <p className="coursecard__desc">{course.description}</p>

      <div className="coursecard__tags">
        {course.tags.slice(0, 2).map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      <div className="coursecard__meta">
        <span>
          <DurationIcon /> {course.durationLabel}
        </span>
        {course.students > 0 && (
          <span>
            <UsersIcon /> {course.students.toLocaleString()} students
          </span>
        )}
        {course.rating > 0 && (
          <span className="coursecard__rating">
            <StarIcon /> {course.rating.toFixed(1)}
          </span>
        )}
      </div>

      <div className="coursecard__foot">
        <div className="coursecard__price">
          <span className="meta">Fee</span>
          <strong>{format(course.pricePKR)}</strong>
        </div>
        <div className="coursecard__actions">
          <Link to={`/courses/${course.slug}`} className="coursecard__view">
            View Details
          </Link>
          <button className="btn btn--primary coursecard__enroll" onClick={() => onEnroll(course)}>
            <span>Enroll</span>
            <span className="arrow">
              <ArrowUR />
            </span>
          </button>
        </div>
      </div>
      {typeof index === 'number' && <span className="coursecard__index" aria-hidden>{String(index + 1).padStart(2, '0')}</span>}
    </article>
  );
}

const DurationIcon = () => (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
    <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
    <path d="M7 4v3l2 1.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
const UsersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 14" fill="none" aria-hidden>
    <circle cx="6" cy="4.5" r="2.3" stroke="currentColor" strokeWidth="1.2" />
    <path d="M1.5 12c0-2.2 2-3.6 4.5-3.6S10.5 9.8 10.5 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M11 3.2A2 2 0 0114 5M11.5 8.6c2 .2 3 1.6 3 3.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/* ---------- Enroll modal ---------- */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function EnrollModal({ course, onClose }: { course: Course | null; onClose: () => void }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', month: '', need: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (course) {
      setForm({ name: '', email: '', phone: '', month: '', need: false });
      setErrors({});
      setDone(false);
    }
  }, [course]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (course) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [course, onClose]);

  if (!course) return null;

  const set = (k: string, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!required(form.name)) er.name = 'Please enter your name';
    if (!isEmail(form.email)) er.email = 'Enter a valid email';
    if (!isPhone(form.phone)) er.phone = 'Enter a valid phone number';
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    await submitForm({
      formName: `Course enrolment — ${course.title}`,
      fields: {
        Course: course.title,
        Name: form.name,
        Email: form.email,
        Phone: form.phone,
        'Preferred batch': form.month,
        'Need-based contribution requested': form.need ? 'Yes' : 'No',
      },
    });
    setBusy(false);
    setDone(true);
  };

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={`Enroll in ${course.title}`} onClick={onClose}>
      <div className="modal__card" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" aria-label="Close" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        {done ? (
          <div className="modal__success">
            <span className="tick" aria-hidden>
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                <path d="M6 13.5l4.5 4.5L20 8" stroke="#145E5A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 className="h3">You're on the list</h3>
            <p className="lead">We'll email payment details via PayFast within 24 hours. Welcome to {course.title}.</p>
            <button className="btn btn--butter" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">Enrollment</span>
            <h3 className="h3 modal__title">{course.title}</h3>
            <form className="modal__form" onSubmit={submit} noValidate>
              <Field label="Full name" error={errors.name}>
                <input value={form.name} onChange={(e) => set('name', e.target.value)} autoFocus />
              </Field>
              <div className="modal__grid">
                <Field label="Email" error={errors.email}>
                  <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
                </Field>
                <Field label="Phone" error={errors.phone}>
                  <input value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                </Field>
              </div>
              <Field label="Preferred batch month">
                <select value={form.month} onChange={(e) => set('month', e.target.value)}>
                  <option value="">Select a month</option>
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </Field>
              <label className="checkline">
                <input type="checkbox" checked={form.need} onChange={(e) => set('need', e.target.checked)} />
                <span>Request a need-based contribution (reduced fee)</span>
              </label>
              <button className="btn btn--primary modal__submit" type="submit" disabled={busy}>
                <span>{busy ? 'Sending…' : 'Submit enrolment'}</span>
                <span className="arrow">
                  <ArrowUR />
                </span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label>{label}</label>
      {children}
      <span className="focusline" />
      {error && <span className="err">{error}</span>}
    </div>
  );
}
