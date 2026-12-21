import Link from 'next/link';
import Reveal from './Reveal';

export default function EmployerCta() {
  return (
    <section className="section section--dark cta-band-wrap">
      <div className="container">
        <Reveal className="cta-band">
          <div className="cta-band__copy">
            <span className="eyebrow">For Employers</span>
            <h2>Make your next hire with a clearer brief.</h2>
            <p>
              Share the role, capabilities, and timing your organisation is considering. Our team
              will review your enquiry and confirm scope and next steps directly.
            </p>
          </div>
          <div className="cta-band__actions">
            <Link className="btn btn--gold" href="/for-employers">
              Discuss a Hiring Need
            </Link>
            <Link className="btn btn--outline-light" href="/contact-us">
              Start a Conversation
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
