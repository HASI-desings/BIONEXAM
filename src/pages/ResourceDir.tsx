import { useMemo, useState } from 'react';
import { Seo, Eyebrow } from '../components/ui';
import type { Resource } from '../data/types';

interface Props {
  kind: 'tools' | 'datasets';
  eyebrow: string;
  title: string;
  intro: string;
  items: Resource[];
  path: string;
}

const ExtIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ResourceDir({ kind, eyebrow, title, intro, items, path }: Props) {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const cats = useMemo(() => ['All', ...Array.from(new Set(items.map((i) => i.category)))], [items]);

  const list = useMemo(() => {
    let r = items.slice();
    if (cat !== 'All') r = r.filter((i) => i.category === cat);
    if (q.trim()) {
      const t = q.toLowerCase();
      r = r.filter((i) => i.name.toLowerCase().includes(t) || i.purpose.toLowerCase().includes(t));
    }
    return r;
  }, [cat, q, items]);

  return (
    <>
      <Seo title={`${title} — BioNexam`} description={intro} path={path} />

      <section className="pagehero pagehero--compact">
        <div className="container pagehero__inner">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="h1">{title}</h1>
          <p className="lead" style={{ maxWidth: 560 }}>
            {intro}
          </p>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="filters">
            <div className="filters__tabs filters__tabs--wrap">
              {cats.map((c) => (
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
              <input placeholder={`Search ${kind}…`} value={q} onChange={(e) => setQ(e.target.value)} aria-label={`Search ${kind}`} />
            </label>
          </div>

          <p className="meta results-count">{list.length} {kind}</p>

          <div className="resgrid">
            {list.map((r) => (
              <a className="rescard" href={r.url} target="_blank" rel="noopener noreferrer" key={r.name}>
                <div className="rescard__head">
                  <span className="rescard__cat">{r.category}</span>
                  <span className="rescard__ext">
                    <ExtIcon />
                  </span>
                </div>
                <h3 className="rescard__name">{r.name}</h3>
                <p>{r.purpose}</p>
              </a>
            ))}
          </div>
          {list.length === 0 && (
            <div className="emptystate">
              <p className="h3">Nothing matches that search</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
