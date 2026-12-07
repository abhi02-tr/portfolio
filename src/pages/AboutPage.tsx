import { useEffect } from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../components/ui/Icons';
import { profileData } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { setPageMeta } from '../lib/seo';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Data Correctness & Idempotency',
    body: 'Systems must handle duplicate requests, network retries, and dropped connections cleanly without double-billing or corrupting ledger state.',
  },
  {
    index: '02',
    title: 'Pragmatic Full-Stack Architecture',
    body: 'Choosing proven tools suited to the problem. TypeScript, explicit schemas, and validation across API boundaries prevent runtime surprises.',
  },
  {
    index: '03',
    title: 'Offline Tolerance & Sync',
    body: 'Designing desktop and kiosk software to keep operating during network outages, queueing events locally for deterministic cloud reconciliation.',
  },
  {
    index: '04',
    title: 'Continuous Learning',
    body: 'Actively exploring practical LLM integration patterns, RAG workflows, and serverless architectures where they solve real product problems.',
  },
];

export const AboutPage: React.FC = () => {
  useEffect(() => {
    setPageMeta(
      'About Abhi Trivedi — Full-Stack Engineer',
      'Engineering background, principles, and experience building full-stack products and backend systems.'
    );
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-12 sm:py-16 md:py-20 text-left">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Profile"
          title="About Abhi Trivedi"
          subtitle="Backend-focused full-stack engineer based in Surat, India."
        />

        <div className="space-y-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
          {profileData.bio.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-[var(--border-subtle)]">
          <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)] mb-6">
            Engineering Principles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border-subtle)] bg-[var(--bg-card)]">
            {PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="p-6 border-r border-b border-[var(--border-subtle)] space-y-2"
              >
                <div className="text-xs font-mono text-[var(--accent)]">{item.index}</div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 p-6 sm:p-8 border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Interested in working together?
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Always open to discussing backend roles, product engineering, or collaborations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              href={`mailto:${profileData.email}`}
              variant="primary"
              size="sm"
              leftIcon={<Mail className="w-3.5 h-3.5" />}
            >
              Email Me
            </Button>
            <Button
              href={profileData.githubUrl}
              isExternal
              variant="outline"
              size="sm"
              leftIcon={<GithubIcon className="w-3.5 h-3.5" />}
              rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              GitHub
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
