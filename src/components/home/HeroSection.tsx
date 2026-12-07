import React from 'react';
import { ArrowRight, ArrowUpRight, FileDown, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';
import { experienceData } from '../../data/experience';
import { getTotalExperienceLabel } from '../../lib/utils';
import { Button } from '../ui/Button';

export const HeroSection: React.FC = () => {
  const currentRole = experienceData[0];
  const totalExperience = getTotalExperienceLabel(experienceData);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <section id="overview" className="pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Kicker */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[var(--border-subtle)] text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
          <span>Full-Stack Software Engineer · Backend Systems</span>
          <span>{profileData.location}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Headline & Bio */}
          <div className="lg:col-span-7 text-left space-y-6">
            <h1 className="text-[clamp(2.35rem,1.6rem+3.4vw,4.15rem)] font-semibold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.06]">
              Building{' '}
              <span className="font-serif-display italic font-normal text-[var(--accent)]">
                dependable
              </span>{' '}
              backends, sync engines, and the interfaces that run them.
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
              I&apos;m <strong className="font-semibold text-[var(--text-primary)]">{profileData.name}</strong>. I design and ship Node.js APIs, relational data models, and full-stack operational tools—from multi-portal insurance workflows and QuickBooks ledgers to offline-tolerant Electron kiosks with metered Stripe billing.
            </p>

            {/* Primary Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button
                onClick={(e) => scrollToSection(e, 'projects')}
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Selected Work
              </Button>

              <Button
                onClick={(e) => scrollToSection(e, 'contact')}
                variant="outline"
                size="lg"
                leftIcon={<Mail className="w-4 h-4" />}
              >
                Get in Touch
              </Button>

              {profileData.resumeAvailable && (
                <Button
                  href={profileData.resumeUrl}
                  download="Abhi_Trivedi_Resume.pdf"
                  variant="ghost"
                  size="lg"
                  leftIcon={<FileDown className="w-4 h-4" />}
                >
                  Resume PDF
                </Button>
              )}
            </div>
          </div>

          {/* Right Column: Engineering Ledger */}
          <aside
            aria-label="Engineering summary"
            className="lg:col-span-5 border border-[var(--border-subtle)] bg-[var(--bg-card)] rounded-lg divide-y divide-[var(--border-subtle)] text-left"
          >
            <div className="px-5 py-3.5 flex items-center justify-between bg-[var(--bg-surface)]/60">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Engineering Dossier
              </span>
              <span className="text-[11px] font-mono text-[var(--accent)]">
                {totalExperience} experience
              </span>
            </div>

            <div className="px-5 py-4 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Current Role
              </div>
              <div className="text-sm font-medium text-[var(--text-primary)]">
                {currentRole.role} · {currentRole.company}
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Scalable features, REST APIs, code quality &amp; automated testing
              </div>
            </div>

            <div className="px-5 py-4 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Primary Stack
              </div>
              <div className="text-xs font-mono text-[var(--text-primary)] leading-relaxed">
                Node.js · TypeScript · PostgreSQL · Supabase · Drizzle ORM · React · Express
              </div>
            </div>

            <div className="px-5 py-4 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Production Integrations
              </div>
              <div className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Stripe Metered Billing, QuickBooks Ledger Sync, AWS (SES, S3, SNS), Google Distance Matrix, Electron IPC
              </div>
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between text-xs font-mono">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                <span>github.com/{profileData.githubUsername}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[var(--text-muted)]">Open to roles</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
