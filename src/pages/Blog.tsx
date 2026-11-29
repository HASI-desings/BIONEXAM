import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo, Eyebrow, Button } from '../components/ui';
import blog from '../data/blog.json';
import type { BlogPost } from '../data/types';

const posts = blog as BlogPost[];
const CATS = ['All', 'Genomics', 'Drug Discovery', 'AI in Biology', 'Careers', 'Tutorials'];

export default function Blog() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    let r = posts.slice();
    if (cat !== 'All') r = r.filter((p) => p.category === cat);
    if (q.trim()) {
      const t = q.toLowerCase();
      r = r.filter((p) => p.title.toLowerCase().includes(t) || p.excerpt.toLowerCase().includes(t));
    }
    return r;
  }, [cat, q]);

  const [lead, ...rest] = list;

  return (
    <>
      <Seo title="Blog — BioNexam" description="Short, practical articles on bioinformatics: genome annotation, molecular dynamics, docking, machine learning and research careers, written by the BioNexam team." path="/community/blog" />

      <section className="pagehero pagehero--compact">
        <div className="container pagehero__inner">
          <Eyebrow>Community · Blog</Eyebrow>
          <h1 className="h1">Notes from the bench</h1>
          <p className="lead" style={{ maxWidth: 520 }}>
            Practical, plain-language articles on the tools and techniques we use every day.
          </p>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="filters">
            <div className="filters__tabs filters__tabs--wrap">
              {CATS.map((c) => (
                <button key={c} className={`chip ${cat === c ? 'chip--on' : ''}`} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
            <label className="search">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <input placeholder="Search articles…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search articles" />
            </label>
          </div>

          {list.length === 0 && (
            <div className="emptystate">
              <p className="h3">No articles match that search</p>
            </div>
          )}

          {lead && (
            <Link to={`/community/blog/${lead.slug}`} className="blogfeature">
              <div className="blogfeature__img">
                <img src={lead.image} alt="" width={1200} height={760} loading="lazy" />
              </div>
              <div className="blogfeature__body">
                <span className="tag">{lead.category}</span>
                <h2 className="h2">{lead.title}</h2>
                <p className="lead">{lead.excerpt}</p>
                <span className="blogfeature__meta meta">
                  {lead.author} · {lead.readTime}
                </span>
              </div>
            </Link>
          )}

          <div className="bloggrid">
            {rest.map((p) => (
              <Link to={`/community/blog/${p.slug}`} className="blogcard" key={p.slug}>
                <div className="blogcard__img">
                  <img src={p.image} alt="" width={700} height={440} loading="lazy" />
                  <span className="tag tag--float">{p.category}</span>
                </div>
                <h3 className="h3">{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="meta">
                  {p.author} · {p.readTime}
                </span>
              </Link>
            ))}
          </div>

          <div className="writeforus">
            <div>
              <h3 className="h3">Have something to share?</h3>
              <p className="lead">We welcome guest articles from students and researchers.</p>
            </div>
            <Button to="/contact?subject=collaboration" variant="primary">
              Write for us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
