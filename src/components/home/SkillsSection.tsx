import React from 'react';
import { skillsData } from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 md:py-24 bg-[var(--bg-surface)]/45 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <SectionHeading
            tag="04 / Technical Matrix"
            title="Tools, Databases & Integrations"
            subtitle="Technologies I use in production—organized by layer rather than arbitrary skill percentages."
          />
        </ScrollReveal>

        <ScrollReveal direction="up" delayMs={60}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border-subtle)] bg-[var(--bg-card)]">
            {skillsData.map((category, idx) => (
              <div
                key={category.id}
                className="p-6 border-r border-b border-[var(--border-subtle)] text-left flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] mb-2">
                    <span>0{idx + 1}</span>
                    <span>{category.skills.length} items</span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5 pt-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className={
                        skill.featured
                          ? 'text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] font-medium'
                          : 'text-[11px] font-mono px-2 py-0.5 rounded bg-transparent text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                      }
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
