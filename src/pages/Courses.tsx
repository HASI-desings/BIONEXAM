import { useMemo, useRef, useState, useLayoutEffect } from 'react';
import Helix from '../three/Helix';
import { Seo, Eyebrow, RevealLines } from '../components/ui';
import { CourseCard, EnrollModal } from '../components/course';
import { CurrencyToggle } from '../lib/currency';
import { useLineReveal, gsap, prefersReducedMotion } from '../lib/motion';
import coursesData from '../data/courses.json';
import type { Course } from '../data/types';

const courses = coursesData as Course[];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;
const TRACKS = ['All Tracks', 'Core Courses', 'Short Modules'] as const;
const SORTS = [
  ['popular', 'Popular'],
  ['rating', 'Rating'],
  ['price', 'Price: low–high'],
  ['duration', 'Duration'],
] as const;

export default function Courses() {
  const titleRef = useLineReveal<HTMLHeadingElement>();
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('All');
  const [track, setTrack] = useState<(typeof TRACKS)[number]>('All Tracks');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<string>('popular');
  const [enroll, setEnroll] = useState<Course | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const prev = useRef<Map<string, DOMRect>>(new Map());

  const counts = useMemo(() => {
    const base = track === 'All Tracks' ? courses : courses.filter((c) => c.track === track);
    return {
      All: base.length,
      Beginner: base.filter((c) => c.level === 'Beginner').length,
      Intermediate: base.filter((c) => c.level === 'Intermediate').length,
      Advanced: base.filter((c) => c.level === 'Advanced').length,
    } as Record<string, number>;
  }, [track]);

  const list = useMemo(() => {
    let r = courses.slice();
    if (track !== 'All Tracks') r = r.filter((c) => c.track === track);
    if (level !== 'All') r = r.filter((c) => c.level === level);
    if (q.trim()) {
      const t = q.toLowerCase();
      r = r.filter((c) => c.title.toLowerCase().includes(t) || c.description.toLowerCase().includes(t));
    }
    r.sort((a, b) => {
      if (sort === 'popular') return b.students - a.students;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'price') return a.pricePKR - b.pricePKR;
      if (sort === 'duration') return a.weeks - b.weeks;
      return 0;
    });
    return r;
  }, [level, track, q, sort]);

  // FLIP: record positions before render, animate after
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;
    const cards = grid.querySelectorAll<HTMLElement>('[data-slug]');
    cards.forEach((card) => {
      const slug = card.dataset.slug!;
      const first = prev.current.get(slug);
      const last = card.getBoundingClientRect();
      if (first) {
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        if (dx || dy) {
          gsap.fromTo(card, { x: dx, y: dy }, { x: 0, y: 0, duration: 0.5, ease: 'power3.out' });
        }
      } else {
        gsap.fromTo(card, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
      }
    });
    const map = new Map<string, DOMRect>();
    cards.forEach((card) => map.set(card.dataset.slug!, card.getBoundingClientRect()));
    prev.current = map;
  }, [list]);

  return (
    <>
      <Seo title="Courses & Trainings — BioNexam" description="51 bioinformatics courses and short modules — genome annotation, drug design, machine learning, RNA-seq and more. Filter by level, search and enrol with need-based contributions." path="/courses" />

      <section className="pagehero">
        <Helix orientation="vertical" bias="30%" opacity={0.55} />
        <div className="container pagehero__inner">
          <Eyebrow>Our trainings & courses</Eyebrow>
          <h1 className="h1" ref={titleRef}>
            <RevealLines lines={['Master bioinformatics with', 'hands-on training designed', 'by researchers']} />
          </h1>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          {/* controls */}
          <div className="filters">
            <div className="filters__tabs" role="tablist" aria-label="Level">
              {LEVELS.map((l) => (
                <button key={l} role="tab" aria-selected={level === l} className={`pill ${level === l ? 'pill--active' : ''}`} onClick={() => setLevel(l)}>
                  {l} <span className="pill__count">{counts[l]}</span>
                </button>
              ))}
            </div>
            <CurrencyToggle />
          </div>

          <div className="filters filters--row2">
            <div className="filters__tabs">
              {TRACKS.map((t) => (
                <button key={t} className={`chip ${track === t ? 'chip--on' : ''}`} onClick={() => setTrack(t)}>
                  {t}
                </button>
              ))}
            </div>
            <div className="filters__right">
              <label className="search">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <input placeholder="Search courses…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search courses" />
              </label>
              <label className="sortsel">
                <span className="meta">Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort courses">
                  {SORTS.map(([v, l]) => (
                    <option key={v} value={v}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <p className="meta results-count">{list.length} course{list.length === 1 ? '' : 's'}</p>

          <div className="coursegrid coursegrid--3" ref={gridRef}>
            {list.map((c) => (
              <div data-slug={c.slug} key={c.slug}>
                <CourseCard course={c} onEnroll={setEnroll} />
              </div>
            ))}
          </div>
          {list.length === 0 && (
            <div className="emptystate">
              <p className="h3">No courses match that search</p>
              <p className="lead">Try a different keyword or clear the filters.</p>
            </div>
          )}
        </div>
      </section>

      <EnrollModal course={enroll} onClose={() => setEnroll(null)} />
    </>
  );
}
