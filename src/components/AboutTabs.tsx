'use client';

import { useState } from 'react';

const TABS = [
  {
    id: 'mission',
    label: 'Mission',
    heading: 'Clear thinking for practical decisions',
    body: 'To help organisations think through business priorities with clarity and consider practical, responsible next steps grounded in their real operating context.',
  },
  {
    id: 'vision',
    label: 'Vision',
    heading: 'A dependable corporate partner',
    body: 'To be a trusted consultancy partner for organisations seeking considered management guidance and respectful, people-focused solutions.',
  },
  {
    id: 'values',
    label: 'Core Values',
    heading: 'Built on discipline and candour',
    bullets: [
      ['Clarity', 'Make the issue, options, and next steps understandable.'],
      ['Integrity', 'Communicate scope honestly without overpromising.'],
      ['Practicality', 'Keep recommendations aligned to context and capacity.'],
      ['Respect for people', 'Weigh human impact across business and workplace decisions.'],
    ],
  },
] as const;

export default function AboutTabs() {
  const [active, setActive] = useState<(typeof TABS)[number]['id']>('mission');
  const current = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <div className="about-tabs">
      <div className="about-tabs__nav" role="tablist" aria-label="Mission, Vision, and Core Values">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            className={`about-tabs__btn${active === tab.id ? ' is-active' : ''}`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        className="about-tabs__panel"
      >
        <h3>{current.heading}</h3>
        {'body' in current ? (
          <p>{current.body}</p>
        ) : (
          <div className="about-tabs__values">
            {current.bullets.map(([title, desc]) => (
              <div key={title}>
                <strong>{title}:</strong> <span>{desc}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
