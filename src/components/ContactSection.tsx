import type { SiteSettings } from '@/lib/types';
import ContactForm from './ContactForm';
import Reveal from './Reveal';

export default function ContactSection({ settings }: { settings: SiteSettings }) {
  return (
    <section className="section section--light" id="contact">
      <div className="container">
        <Reveal className="section-header">
          <div className="section-header__copy">
            <span className="eyebrow">Contact Us</span>
            <h2>Start a Conversation</h2>
            <p>
              Reach out regarding management consultancy, general enquiries, or organisational
              support.
            </p>
          </div>
        </Reveal>

        <Reveal className="contact-grid">
          <div>
            <div className="contact-details">
              <div className="contact-detail-item">
                <strong>Registered Office</strong>
                <p>{settings.address}</p>
              </div>
              <div className="contact-detail-item">
                <strong>Email</strong>
                {settings.contactEmail ? (
                  <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
                ) : (
                  <p style={{ color: 'var(--color-text-subtle)' }}>
                    Configurable in Admin Settings once verified.
                  </p>
                )}
              </div>
              <div className="contact-detail-item">
                <strong>Phone</strong>
                {settings.contactPhone ? (
                  <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                    {settings.contactPhone}
                  </a>
                ) : (
                  <p style={{ color: 'var(--color-text-subtle)' }}>
                    Configurable in Admin Settings once verified.
                  </p>
                )}
              </div>
              <div className="contact-detail-item">
                <strong>Corporate Identity</strong>
                <p>CIN: {settings.cin}</p>
              </div>
            </div>

            <div className="map-frame">
              {settings.addressVerified && settings.mapsEmbedUrl ? (
                <iframe
                  src={settings.mapsEmbedUrl}
                  title="RJHITANSH Registered Office Map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="map-placeholder">
                  Map embed activates automatically once the exact map pin is verified in Admin
                  Settings.
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
