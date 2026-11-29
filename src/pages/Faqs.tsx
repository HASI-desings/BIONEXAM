import { useState } from 'react';
import { Seo, Eyebrow, Button } from '../components/ui';
import faqs from '../data/faqs.json';
import type { Faq } from '../data/types';

export default function Faqs() {
  const [open, setOpen] = useState<number>(0);
  const list = faqs as Faq[];
  return (
    <>
      <Seo title="FAQs — BioNexam" description="Answers to common questions about BioNexam courses, services, pricing, certificates, need-based contributions, confidentiality and payments." path="/community/faqs" />

      <section className="pagehero pagehero--compact">
        <div className="container pagehero__inner">
          <Eyebrow>Community · FAQs</Eyebrow>
          <h1 className="h1">Questions, answered</h1>
        </div>
      </section>

      <section className="section tight">
        <div className="container faqwrap">
          <div className="accordion accordion--faq">
            {list.map((f, i) => (
              <div className={`accordion__item ${open === i ? 'is-open' : ''}`} key={f.q}>
                <button className="accordion__head" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span className="accordion__title">{f.q}</span>
                  <span className="accordion__plus" aria-hidden />
                </button>
                <div className="accordion__panel">
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
          <aside className="faqaside card">
            <h3 className="h3">Still have a question?</h3>
            <p className="lead">Our team is happy to help — we reply within 24 hours.</p>
            <Button to="/contact" variant="primary">
              Contact us
            </Button>
          </aside>
        </div>
      </section>
    </>
  );
}
