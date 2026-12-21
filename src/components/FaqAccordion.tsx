'use client';

import { useState } from 'react';

const FAQS = [
  {
    q: 'How does an engagement with RJHITANSH begin?',
    a: 'Every engagement begins with a short discovery discussion via our enquiry form. We clarify your business priority, context, and timeline first, then confirm the agreed scope, responsibilities, and deliverables before proceeding.',
  },
  {
    q: 'What is RJHITANSH’s primary area of focus?',
    a: 'Management Consultancy Activities form our primary object under the company’s Memorandum of Association—covering business direction and planning, organisation and role clarity, operating reviews, and implementation planning. People and recruitment support is scoped separately as required.',
  },
  {
    q: 'How are submitted candidate resumes handled?',
    a: 'Uploaded resumes (PDF, DOC, or DOCX, up to 5 MB) are validated on the server, renamed with randomised identifiers, and stored outside public web directories. Only authorised administrators can download files through authenticated sessions.',
  },
  {
    q: 'Do you only work with organisations in Jaipur?',
    a: 'Our registered office is in Sanganer, Jaipur, Rajasthan. Scope, geography, and delivery format—whether in-person or remote—are confirmed individually for each enquiry based on feasibility.',
  },
] as const;

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.q}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${idx}`}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              <span>{item.q}</span>
              <span className="faq-icon" aria-hidden="true">+</span>
            </button>
            <div
              className="faq-panel-wrap"
              id={`faq-panel-${idx}`}
              aria-hidden={!isOpen}
            >
              <div className="faq-panel">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
