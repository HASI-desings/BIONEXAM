import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Seo, Eyebrow, Button } from '../components/ui';
import { CourseCard, EnrollModal } from '../components/course';
import { useCurrency } from '../lib/currency';
import { useRise } from '../lib/motion';
import coursesData from '../data/courses.json';
import type { Course } from '../data/types';
import NotFound from './NotFound';

const courses = coursesData as Course[];

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((c) => c.slug === slug);
  const [enroll, setEnroll] = useState<Course | null>(null);
  const [open, setOpen] = useState<number>(0);
  const { format } = useCurrency();
  const riseRef = useRise<HTMLDivElement>();

  if (!course) return <NotFound />;

  const related = courses.filter((c) => c.level === course.level && c.slug !== course.slug && c.track === course.track).slice(0, 3);
  const includes = ['HD Video Lectures', 'Downloadable Resources', 'Certificate of Completion', 'Lifetime Access'];

  return (
    <>
      <Seo title={`${course.title} — BioNexam Courses`} description={course.description} path={`/courses/${course.slug}`} />

      <section className="detailhero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/courses">Courses</Link> <span>/</span> <span>{course.track}</span>
          </div>
          <div className="detailhero__grid">
            <div>
              <span className={`level level--${course.level.toLowerCase()}`}>{course.level}</span>
              <h1 className="h1 detailhero__title">{course.title}</h1>
              <p className="lead">{course.description}</p>
              <div className="detailhero__tags">
                {course.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <aside className="detailcard card">
              <div className="detailcard__price">
                <span className="meta">Course fee</span>
                <strong>{format(course.pricePKR)}</strong>
              </div>
              <ul className="detailcard__facts">
                <li>
                  <span>Duration</span>
                  <b>{course.durationLabel}</b>
                </li>
                {course.students > 0 && (
                  <li>
                    <span>Students</span>
                    <b>{course.students.toLocaleString()}</b>
                  </li>
                )}
                {course.rating > 0 && (
                  <li>
                    <span>Rating</span>
                    <b>★ {course.rating.toFixed(1)}</b>
                  </li>
                )}
                <li>
                  <span>Level</span>
                  <b>{course.level}</b>
                </li>
              </ul>
              <button className="btn btn--primary detailcard__btn" onClick={() => setEnroll(course)}>
                <span>Enroll Now</span>
                <span className="arrow">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                    <path d="M4 12L12 4M12 4H5M12 4V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              <div className="detailcard__includes">
                <span className="meta">Course includes</span>
                <ul>
                  {includes.map((i) => (
                    <li key={i}>
                      <Check /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container detail-body">
          <div className="detail-main">
            <h2 className="h3 detail-h">Syllabus</h2>
            <div className="accordion">
              {course.syllabus.map(([label, title, topics], i) => (
                <div className={`accordion__item ${open === i ? 'is-open' : ''}`} key={i}>
                  <button className="accordion__head" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                    <span className="accordion__week">{label}</span>
                    <span className="accordion__title">{title}</span>
                    <span className="accordion__plus" aria-hidden />
                  </button>
                  <div className="accordion__panel">
                    <ul>
                      {topics.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="detail-two" ref={riseRef}>
              <div data-rise>
                <h2 className="h3 detail-h">Learning outcomes</h2>
                <ul className="ticklist">
                  {course.outcomes.map((o) => (
                    <li key={o}>
                      <Check /> {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div data-rise>
                <h2 className="h3 detail-h">Prerequisites</h2>
                <ul className="ticklist ticklist--muted">
                  {course.prerequisites.map((p) => (
                    <li key={p}>
                      <Dot /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="detail-side">
            <div className="instructor card">
              <span className="meta">Instructor</span>
              <div className="instructor__row">
                <span className="monogram" aria-hidden>
                  {course.instructor.name.replace(/^(Mr|Ms|Dr|Prof|Prof\. Dr)\.?\s*/, '').split(' ').map((w) => w[0]).slice(0, 2).join('')}
                </span>
                <div>
                  <strong>{course.instructor.name}</strong>
                  <span>{course.instructor.role}</span>
                </div>
              </div>
              <p>{course.instructor.bio}</p>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section tight bg-mint">
          <div className="container">
            <Eyebrow>Related courses</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 32 }}>
              Continue at {course.level.toLowerCase()} level
            </h2>
            <div className="coursegrid coursegrid--3">
              {related.map((c) => (
                <CourseCard course={c} key={c.slug} onEnroll={setEnroll} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* sticky enroll bar */}
      <div className="stickybar">
        <div className="container stickybar__inner">
          <div>
            <strong>{course.title}</strong>
            <span>{format(course.pricePKR)} · {course.durationLabel}</span>
          </div>
          <Button onClick={() => setEnroll(course)} variant="primary">
            Enroll Now
          </Button>
        </div>
      </div>

      <EnrollModal course={enroll} onClose={() => setEnroll(null)} />
    </>
  );
}

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="ck">
    <circle cx="8" cy="8" r="8" fill="#E7EEFF" />
    <path d="M4.5 8l2.2 2.2L11.5 5.5" stroke="#1B52C9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Dot = () => <span className="dot" aria-hidden />;
