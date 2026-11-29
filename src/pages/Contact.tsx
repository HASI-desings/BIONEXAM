import { useSearchParams } from 'react-router-dom';
import Helix from '../three/Helix';
import { Seo, Eyebrow } from '../components/ui';
import { ContactForm } from '../components/forms';

const InfoIcon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

export default function Contact() {
  const [params] = useSearchParams();
  const subject = params.get('subject') || undefined;

  return (
    <>
      <Seo title="Contact — BioNexam" description="Get in touch with BioNexam in Lahore, Pakistan. We respond within 24 hours and offer a free consultation on the right course or service for you." path="/contact" />

      <section className="contact">
        <div className="contact__helix">
          <Helix orientation="vertical" bias="0%" opacity={0.6} />
        </div>
        <div className="container contact__grid">
          <div className="contact__left">
            <Eyebrow>Get in touch</Eyebrow>
            <h1 className="h1">Let's talk about your research</h1>
            <p className="lead">
              Whether it's a course, a service or a collaboration — tell us what you need and we'll point you in the
              right direction.
            </p>

            <div className="contact__cards">
              <div className="infocard">
                <span className="infocard__icon">
                  <InfoIcon d="M3 5h14v10H3zM3 6l7 5 7-5" />
                </span>
                <div>
                  <span className="meta">Email</span>
                  <a href="mailto:bionexam@gmail.com">bionexam@gmail.com</a>
                </div>
              </div>
              <div className="infocard">
                <span className="infocard__icon">
                  <InfoIcon d="M4 3h3l1 4-2 1a8 8 0 004 4l1-2 4 1v3a2 2 0 01-2 2A13 13 0 013 5a2 2 0 012-2z" />
                </span>
                <div>
                  <span className="meta">Phone · Mon–Fri 9AM–6PM PKT</span>
                  <a href="tel:+923099404343">+92 309 9404343</a>
                </div>
              </div>
              <div className="infocard">
                <span className="infocard__icon">
                  <InfoIcon d="M10 18s6-5 6-10a6 6 0 00-12 0c0 5 6 10 6 10z M10 8h.01" />
                </span>
                <div>
                  <span className="meta">Office</span>
                  <span>Lahore, Punjab, Pakistan</span>
                </div>
              </div>
              <a className="infocard" href="https://www.linkedin.com/company/bionexam/" target="_blank" rel="noopener noreferrer">
                <span className="infocard__icon">
                  <InfoIcon d="M4 7v9M4 4v.01M8 16v-5a2.5 2.5 0 015 0v5" />
                </span>
                <div>
                  <span className="meta">LinkedIn</span>
                  <span>@bionexam</span>
                </div>
              </a>
            </div>
          </div>

          <div className="contact__right">
            <div className="contact__formcard card">
              <ContactForm presetSubject={subject} />
            </div>
          </div>
        </div>

        <div className="container">
          <div className="contact__map">
            <iframe
              title="BioNexam location — Lahore"
              src="https://www.openstreetmap.org/export/embed.html?bbox=74.21%2C31.44%2C74.45%2C31.62&layer=mapnik&marker=31.5204%2C74.3587"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="contact__note center meta">We typically respond within 24 hours • Free consultation available</p>
        </div>
      </section>
    </>
  );
}
