import type { SiteSettings } from '@/lib/types';
import ContactForm from './ContactForm';
import Reveal from './Reveal';

export default function ContactSection({ settings }: { settings: SiteSettings }) {
  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal className="section-header">
          <div className="section-header__copy">
            <span className="eyebrow">Contact Us</span>
            <h2>Start with a conversation</h2>
            <p>
              Tell us a little about your business question or people-related need. We use every
              enquiry to understand your priorities and discuss how our scope can help.
            </p>
          </div>
        </Reveal>

        <Reveal className="contact-layout">
          <div className="contact-panel">
            <div>
              <h3>Corporate Office</h3>
              <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.96rem' }}>
                Reach out using the enquiry form and our team will respond promptly.
              </p>
            </div>

            <div className="contact-panel__highlights">
              <div>
                <span className="contact-panel__dot" aria-hidden="true" />
                <span>Manpower recruitment, placement services &amp; HR consultancy</span>
              </div>
              <div>
                <span className="contact-panel__dot" aria-hidden="true" />
                <span>White-collar, blue-collar &amp; permanent hiring Pan India</span>
              </div>
              <div>
                <span className="contact-panel__dot" aria-hidden="true" />
                <span>Payroll services &amp; candidate CV submissions</span>
              </div>
            </div>

            <div className="contact-panel__items">
              <div className="contact-panel__item">
                <strong>Registered Office</strong>
                <p>{settings.address}</p>
              </div>
              {settings.contactEmail && (
                <div className="contact-panel__item">
                  <strong>Email</strong>
                  <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
                </div>
              )}
              {settings.contactPhone && (
                <div className="contact-panel__item">
                  <strong>Phone</strong>
                  <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                    {settings.contactPhone}
                  </a>
                </div>
              )}
              <div className="contact-panel__item">
                <strong>Corporate Identity Number</strong>
                <p style={{ fontVariantNumeric: 'tabular-nums' }}>{settings.cin}</p>
              </div>
              <div className="contact-panel__item">
                <strong>Direct Desk</strong>
                <p>Use the adjacent form for confidential business or candidate enquiries.</p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3 style={{ marginBottom: 6 }}>Send an enquiry</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem', marginBottom: 22 }}>
              Share your context below and our team will review and follow up directly.
            </p>
            <ContactForm />
          </div>
        </Reveal>

        {settings.addressVerified && settings.mapsEmbedUrl && (
          <div className="map-frame">
            <iframe
              src={settings.mapsEmbedUrl}
              title="RJHITANSH Registered Office Map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </section>
  );
}
