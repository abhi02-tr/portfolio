import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight, FileDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { ScrollReveal } from '../ui/ScrollReveal';
import { copyToClipboard } from '../../lib/utils';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(profileData.email);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <SectionHeading
            tag="07 / Contact"
            title="Start a Conversation"
            subtitle="Open to backend or full-stack engineering roles, SaaS product builds, and technical collaborations."
          />
        </ScrollReveal>

        <ScrollReveal direction="up" delayMs={60}>
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-card)] rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center text-left">
            <div className="lg:col-span-7 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Direct Email
              </div>
              <div className="text-lg sm:text-2xl font-mono font-medium text-[var(--text-primary)] break-all">
                {profileData.email}
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Based in {profileData.location}. Usually respond within a day.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2.5">
              <Button
                type="button"
                onClick={handleCopyEmail}
                variant="outline"
                size="md"
                leftIcon={
                  copied ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )
                }
              >
                {copied ? 'Copied' : 'Copy Email'}
              </Button>

              <Button
                href={`mailto:${profileData.email}?subject=Engineering%20Conversation`}
                variant="primary"
                size="md"
                leftIcon={<Mail className="w-4 h-4" />}
              >
                Send Email
              </Button>
            </div>

            <div className="lg:col-span-12 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
              <Button
                href={profileData.githubUrl}
                isExternal
                variant="ghost"
                size="sm"
                leftIcon={<GithubIcon className="w-4 h-4" />}
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                GitHub
              </Button>

              {profileData.linkedinUrl && (
                <Button
                  href={profileData.linkedinUrl}
                  isExternal
                  variant="ghost"
                  size="sm"
                  leftIcon={<LinkedinIcon className="w-4 h-4" />}
                  rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                >
                  LinkedIn
                </Button>
              )}

              {profileData.resumeAvailable && (
                <Button
                  href={profileData.resumeUrl}
                  download="Abhi_Trivedi_Resume.pdf"
                  variant="ghost"
                  size="sm"
                  leftIcon={<FileDown className="w-4 h-4" />}
                >
                  Download Resume
                </Button>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
