import React from 'react';

const CORE_CAPABILITIES = [
  { label: 'Runtime & APIs', value: 'Node.js · Express · REST' },
  { label: 'Data & ORM', value: 'PostgreSQL · MySQL · Drizzle' },
  { label: 'Frontend', value: 'React · Next.js · TypeScript' },
  { label: 'Billing & Ledgers', value: 'Stripe · QuickBooks API' },
  { label: 'Cloud & Async', value: 'AWS SES / S3 / SNS · WebSockets' },
  { label: 'Desktop & Edge', value: 'Electron · SQLite Offline Sync' },
];

export const TechStrip: React.FC = () => {
  return (
    <section
      aria-label="Core technical capabilities"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
          {CORE_CAPABILITIES.map((item) => (
            <div key={item.label} className="py-4 px-3 first:pl-0 last:pr-0 text-left">
              <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {item.label}
              </div>
              <div className="text-xs font-medium text-[var(--text-primary)] mt-1">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
