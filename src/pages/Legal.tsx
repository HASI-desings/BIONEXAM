import { useEffect, useState } from 'react';
import { Seo, Eyebrow } from '../components/ui';

type Kind = 'privacy' | 'refund' | 'service' | 'terms';
interface Doc {
  title: string;
  desc: string;
  path: string;
  sections: { id: string; h: string; body: string[] }[];
}

const DOCS: Record<Kind, Doc> = {
  privacy: {
    title: 'Privacy Policy',
    desc: 'How BioNexam collects, uses and protects your personal information.',
    path: '/privacy',
    sections: [
      { id: 'collect', h: 'Information we collect', body: ['We collect personal information such as your name, email and contact details only for order processing, support and service delivery.', 'We collect this information when you enrol in a course, request a service, register for a webinar or contact us.'] },
      { id: 'use', h: 'How we use it', body: ['Your information is used solely to deliver the services you request, to respond to your enquiries and to process payments.', 'We never sell or share your personal information, except where the law requires it or where it is needed to process secure payments through trusted gateways such as PayFast.'] },
      { id: 'consent', h: 'Consent', body: ['By using this website and our services, you consent to the collection and use of your information as described in this policy.'] },
      { id: 'changes', h: 'Changes to this policy', body: ['This policy may be updated periodically. Continued use of the site after changes means you accept the updated policy.'] },
    ],
  },
  refund: {
    title: 'Refund Policy',
    desc: 'When and how refunds are issued for BioNexam services and trainings.',
    path: '/refund-policy',
    sections: [
      { id: 'scope', h: 'Digital services are final', body: ['Our digital services, trainings and resources are final once purchased and delivered.'] },
      { id: 'eligible', h: 'When a refund applies', body: ['Refunds are issued only for duplicate payment, a technical error, or non-delivery of a service on BioNexam’s side.', 'Refund requests must be made within 7 days of purchase.'] },
      { id: 'process', h: 'How refunds are processed', body: ['Approved refunds are processed through PayFast and can take up to 10 business days to appear in your account.'] },
    ],
  },
  service: {
    title: 'Service Policy',
    desc: 'The scope, delivery and quality standards behind BioNexam services.',
    path: '/service-policy',
    sections: [
      { id: 'scope', h: 'Scope of services', body: ['Our scope covers online courses, live webinars, consultancy and data analysis — each with stated deliverables, timelines and prerequisites.'] },
      { id: 'availability', h: 'Availability & delivery', body: ['Availability follows the advertised schedules. Links for live events are sent by email or through the student dashboard.', 'BioNexam may change content, schedules, instructors or format. Registered users are notified and offered rescheduling or a refund where appropriate.'] },
      { id: 'support', h: 'Support', body: ['Support is available at bionexam@gmail.com and +92 309 9404343, typically within 24 hours, with urgent issues prioritised.'] },
      { id: 'quality', h: 'Quality assurance', body: ['Complaints are investigated, and the remedy may be a retraining session, a partial refund or a replacement service.', 'We are not responsible for third-party downtime, such as payment gateways or video hosts.'] },
    ],
  },
  terms: {
    title: 'Terms of Service',
    desc: 'The terms governing your use of the BioNexam website and services.',
    path: '/terms',
    sections: [
      { id: 'use', h: 'Acceptable use', body: ['Use the site responsibly and lawfully.'] },
      { id: 'ip', h: 'Intellectual property', body: ['All course materials, videos and content are the intellectual property of BioNexam and cannot be reproduced without permission.'] },
      { id: 'changes', h: 'Changes to these terms', body: ['These terms may change. Continued use of the site means acceptance of the updated terms.'] },
    ],
  },
};

export default function Legal({ kind }: { kind: Kind }) {
  const doc = DOCS[kind];
  const [active, setActive] = useState(doc.sections[0].id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    doc.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [doc]);

  return (
    <>
      <Seo title={`${doc.title} — BioNexam`} description={doc.desc} path={doc.path} />

      <section className="pagehero pagehero--compact">
        <div className="container pagehero__inner">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="h1">{doc.title}</h1>
          <p className="meta">Last updated: January 2026</p>
        </div>
      </section>

      <section className="section tight">
        <div className="container legal">
          <aside className="legal__toc">
            <span className="meta">On this page</span>
            <ul>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={active === s.id ? 'is-active' : ''}>
                    {s.h}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
          <div className="legal__body">
            {doc.sections.map((s) => (
              <section id={s.id} key={s.id} className="legal__section">
                <h2 className="h3">{s.h}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="lead">
                    {p}
                  </p>
                ))}
              </section>
            ))}
            <p className="legal__contact meta">
              Questions about this policy? Email <a href="mailto:bionexam@gmail.com">bionexam@gmail.com</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
