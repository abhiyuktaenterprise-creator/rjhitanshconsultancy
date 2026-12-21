import Link from 'next/link';
import Reveal from './Reveal';

export default function EmployerCta() {
  return (
    <section className="section section--dark">
      <div className="container">
        <Reveal className="cta-band">
          <div className="cta-band__copy">
            <span className="eyebrow">For Employers</span>
            <h2>Looking for the Right Talent?</h2>
            <p>
              Tell us about your hiring requirements and let us understand how we can support your
              organisation.
            </p>
          </div>
          <Link className="btn btn--gold" href="/for-employers">
            Submit Hiring Requirement
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
