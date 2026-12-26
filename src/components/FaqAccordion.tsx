'use client';

import { useState } from 'react';

const FAQS = [
  {
    q: 'How does an engagement with RJHITANSH begin?',
    a: 'Every engagement begins with a short discovery discussion via our enquiry form. We clarify your business priority, context, and timeline first, then confirm the agreed scope, responsibilities, and deliverables before proceeding.',
  },
  {
    q: 'What HR and recruitment services does RJHITANSH provide?',
    a: 'We focus on Pan-India HR & Recruitment solutions — including Manpower Recruitment, Placement Services, Talent Solutions, Permanent Hiring, and Payroll Services covering white-collar and blue-collar roles.',
  },
  {
    q: 'Which industries do you support?',
    a: 'We support hiring and HR needs across Banking & Financial Services, Hospitality & Tourism, Manufacturing & Industrial, IT, Retail & Consumer Goods, Healthcare & Pharma, Logistics & Supply Chain, and Education.',
  },
  {
    q: 'How are submitted candidate resumes handled?',
    a: 'Uploaded resumes (PDF, DOC, or DOCX, up to 5 MB) are validated on the server, renamed with randomised identifiers, and stored outside public web directories. Only authorised administrators can download files through authenticated sessions.',
  },
  {
    q: 'Do you provide Pan-India recruitment and payroll services?',
    a: 'Yes. We provide manpower recruitment, placement, and payroll support Pan India. Our registered office is in Sanganer, Jaipur, Rajasthan, and scope, geography, and delivery format—whether in-person or remote—are confirmed individually for each enquiry.',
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
