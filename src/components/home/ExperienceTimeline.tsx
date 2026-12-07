import React from 'react';
import { experienceData } from '../../data/experience';
import { formatExperienceDuration, getTotalExperienceLabel } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';

export const ExperienceTimeline: React.FC = () => {
  const totalExperience = getTotalExperienceLabel(experienceData);

  return (
    <section id="experience" className="py-16 md:py-24 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <SectionHeading
            tag={`03 / Career Ledger · ${totalExperience}`}
            title="Work Experience"
            subtitle="Production engineering across enterprise SaaS, multi-portal operations, and client product delivery."
          />
        </ScrollReveal>

        <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
          {experienceData.map((exp, idx) => (
            <ScrollReveal key={exp.id} delayMs={idx * 80}>
              <article className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 text-left">
                {/* Left Column: Period & Company */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-[var(--accent)] font-medium">{exp.period}</span>
                    <span className="text-[var(--text-muted)]">
                      ({formatExperienceDuration(exp.startDate, exp.endDate)})
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                    {exp.company}
                  </h3>
                  <div className="text-xs font-mono text-[var(--text-muted)]">
                    {exp.employmentType} · {exp.location}
                  </div>
                </div>

                {/* Right Column: Role, Highlights & Stack */}
                <div className="lg:col-span-8 space-y-4">
                  <div>
                    <div className="text-base font-semibold text-[var(--text-primary)]">
                      {exp.role}
                    </div>
                    <p className="mt-1.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-1">
                    {exp.highlights.map((item, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span className="font-mono text-[var(--accent)] mt-0.5 shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
