import { useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Lock } from 'lucide-react';
import { GithubIcon } from '../components/ui/Icons';
import { projectsData } from '../data/projects';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ThemePreviewShowcase } from '../components/projects/ThemePreviewShowcase';
import { setPageMeta } from '../lib/seo';
import { runViewTransition } from '../lib/utils';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectsData[currentIndex];

  useEffect(() => {
    if (project) {
      setPageMeta(`${project.title} — Case Study`, project.shortDescription);
      if (location.hash === '#themes') {
        window.setTimeout(() => {
          document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [project, location.hash]);

  if (!project) {
    return (
      <div className="py-24 text-center max-w-lg mx-auto px-4">
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] mb-3">Project Not Found</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-6">
          The requested project case study does not exist or has been moved.
        </p>
        <Button
          onClick={() => runViewTransition(() => navigate('/projects'))}
          variant="primary"
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          Back to All Projects
        </Button>
      </div>
    );
  }

  const prevProject =
    currentIndex > 0 ? projectsData[currentIndex - 1] : projectsData[projectsData.length - 1];
  const nextProject =
    currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : projectsData[0];

  return (
    <div className="py-10 sm:py-16 md:py-20 text-left">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="/projects"
          onClick={(e) => {
            e.preventDefault();
            runViewTransition(() => navigate('/projects'));
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Archive</span>
        </a>

        {/* Header */}
        <header className="pb-8 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant="primary" size="md">
              {project.category}
            </Badge>

            {project.evidenceStatus === 'verified' ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Verified Public Evidence
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                Proprietary Production System
              </span>
            )}

            {project.timeline && (
              <span className="text-xs font-mono text-[var(--text-muted)]">· {project.timeline}</span>
            )}
          </div>

          <h1 className="text-[clamp(2rem,1.4rem+2.5vw,3.1rem)] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.1]">
            {project.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
            {project.shortDescription}
          </p>

          <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-mono text-[var(--text-muted)]">
              ROLE: <span className="text-[var(--text-primary)] font-medium">{project.role}</span>
            </div>

            <div className="flex items-center gap-2.5">
              {project.links.live && (
                <Button
                  href={project.links.live}
                  isExternal
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                >
                  Open Live Site
                </Button>
              )}
              {project.links.github && (
                <Button
                  href={project.links.github}
                  isExternal
                  variant="outline"
                  size="sm"
                  leftIcon={<GithubIcon className="w-3.5 h-3.5" />}
                  rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                >
                  Source Code
                </Button>
              )}
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="py-10 space-y-10">
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
              01 / Overview
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
              {project.overview}
            </p>
          </section>

          {project.slug === 'bizzpocket' && <ThemePreviewShowcase />}

          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
              02 / Core Capabilities
            </h2>
            <ul className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-secondary)]"
                >
                  <span className="font-mono text-[var(--accent)] mt-0.5 shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
              03 / Engineering Highlights
            </h2>
            <ul className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
              {project.engineeringHighlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-secondary)]"
                >
                  <span className="font-mono text-[var(--accent)] mt-0.5 shrink-0" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.architecture && (
            <section className="space-y-4">
              <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
                04 / System Architecture
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
                {project.architecture.flowDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border-subtle)] bg-[var(--bg-card)]">
                {project.architecture.keyModules.map((mod) => (
                  <div
                    key={mod.name}
                    className="p-5 border-r border-b border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{mod.name}</div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
              05 / Stack
            </h2>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono rounded bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Case study pagination"
          className="pt-8 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <a
            href={`/projects/${prevProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              runViewTransition(() => navigate(`/projects/${prevProject.slug}`));
            }}
            className="p-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-colors text-left"
          >
            <div className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1.5 mb-1">
              <ArrowLeft className="w-3 h-3" />
              <span>Previous</span>
            </div>
            <div className="text-sm font-semibold text-[var(--text-primary)]">{prevProject.title}</div>
          </a>

          <a
            href={`/projects/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              runViewTransition(() => navigate(`/projects/${nextProject.slug}`));
            }}
            className="p-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-colors sm:text-right"
          >
            <div className="text-[11px] font-mono text-[var(--text-muted)] flex items-center sm:justify-end gap-1.5 mb-1">
              <span>Next</span>
              <ArrowRight className="w-3 h-3" />
            </div>
            <div className="text-sm font-semibold text-[var(--text-primary)]">{nextProject.title}</div>
          </a>
        </nav>
      </div>
    </div>
  );
};
