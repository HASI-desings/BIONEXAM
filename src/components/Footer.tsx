import { Link } from 'react-router-dom';
import { Logo } from './ui';

const cols = [
  {
    title: 'Explore',
    links: [
      ['About', '/about'],
      ['Courses', '/courses'],
      ['Services', '/services'],
      ['Webinars', '/webinars'],
      ['Careers', '/careers'],
      ['Meet our CEO', '/ceo'],
    ],
  },
  {
    title: 'Community',
    links: [
      ['Blog', '/community/blog'],
      ['Forum', '/community/forum'],
      ['FAQs', '/community/faqs'],
      ['Tools', '/resources/tools'],
      ['Datasets', '/resources/datasets'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['Privacy Policy', '/privacy'],
      ['Refund Policy', '/refund-policy'],
      ['Service Policy', '/service-policy'],
      ['Terms', '/terms'],
    ],
  },
];

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <rect x="1.5" y="3" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
    <path d="M2 4.5l6 4 6-4" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 2.5h2.5l1 3-1.5 1a8 8 0 004 4l1-1.5 3 1V13a1.5 1.5 0 01-1.6 1.5A11 11 0 013.5 4 1.5 1.5 0 013 2.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
);
const PinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M8 14s5-4.2 5-8A5 5 0 003 6c0 3.8 5 8 5 8z" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="8" cy="6" r="1.8" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
    <rect x="1" y="1" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.3" />
    <path d="M5 7.5V13M5 5v.01M8.5 13V9.8c0-1 .7-1.8 1.8-1.8s1.7.8 1.7 1.8V13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p className="footer__mission">
              Your nexus for bioinformatics solutions — training, in-silico analysis and mentorship, open to everyone
              through need-based contributions.
            </p>
            <a
              className="footer__linkedin"
              href="https://www.linkedin.com/company/bionexam/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon /> Follow us on LinkedIn
            </a>
          </div>

          {cols.map((c) => (
            <div className="footer__col" key={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer__col footer__contact">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:bionexam@gmail.com">
                  <MailIcon /> bionexam@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+923099404343">
                  <PhoneIcon /> +92 309 9404343
                </a>
              </li>
              <li>
                <span>
                  <PinIcon /> Lahore, Punjab, Pakistan
                </span>
              </li>
            </ul>
            <p className="footer__note">We respond within 24 hours • Free consultation available</p>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden>
          BioNexam
        </div>

        <div className="footer__legal">
          <span>© {new Date().getFullYear()} BioNexam — a project of Naveed-e-Pakistan welfare organisation.</span>
          <span>Mon–Fri, 9AM–6PM PKT • Payments via PayFast</span>
        </div>
      </div>
    </footer>
  );
}
