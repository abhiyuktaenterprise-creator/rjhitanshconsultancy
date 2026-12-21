import Link from 'next/link';
import Reveal from './Reveal';

export default function EmployerCta() {
  return (
    <section className="section section--dark cta-band-wrap">
      <div className="container">
        <Reveal className="cta-band">
          <div className="cta-band__copy">
            <span className="eyebrow">For Employers</span>
            <h2>Looking for the Right Talent?</h2>
            <p>
              Share your hiring requirements with our team and let us understand how we can support
              your organisation&apos;s priorities with discretion and clarity.
            </p>
          </div>
          <div className="cta-band__actions">
            <Link className="btn btn--gold" href="/for-employers">
              Submit Hiring Requirement
            </Link>
            <Link className="btn btn--outline-light" href="/contact-us">
              Contact Our Team
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
