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
              Connect with RJHITANSH Consultancies Private Limited for management consultancy,
              hiring enquiries, or general correspondence.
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
