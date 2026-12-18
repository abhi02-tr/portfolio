import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Lock, Globe } from 'lucide-react';
import { projectsData } from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { ScrollReveal } from '../ui/ScrollReveal';
import { runViewTransition } from '../../lib/utils';

export const FeaturedProjects: React.FC = () => {
  const featured = projectsData.filter((p) => p.featured);
  const navigate = useNavigate();

  const openCaseStudy = (slug: string) => {
    runViewTransition(() => navigate(`/projects/${slug}`));
  };

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <SectionHeading
            tag="01 / Selected Work"
            title="Production Systems & Case Studies"
            subtitle="Multi-tenant SaaS, enterprise claims workflows, offline-tolerant POS sync, and open-source developer tools."
            action={
              <Button
                onClick={() => runViewTransition(() => navigate('/projects'))}
                variant="outline"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                All {projectsData.length} Projects
              </Button>
            }
          />
        </ScrollReveal>

        {/* Architectural Index List */}
        <div className="border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
          {featured.map((project, idx) => (
            <ScrollReveal key={project.slug} delayMs={idx * 60}>
              <article className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start text-left group">
                {/* Index & Metadata */}
                <div className="lg:col-span-3 flex lg:flex-col justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-[var(--accent)] font-semibold">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)] lg:mt-2">
                    {project.visibility === 'public' ? (
                      <Globe className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3 h-3" aria-hidden="true" />
                    )}
                    <span>{project.timeline || project.visibility}</span>
                  </div>
                </div>

                {/* Title, Summary & Highlights */}
                <div className="lg:col-span-6 space-y-3">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    <a
                      href={`/projects/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openCaseStudy(project.slug);
                      }}
                      className="focus:outline-none focus-visible:underline"
                    >
                      {project.title}
                    </a>
                  </h3>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {project.engineeringHighlights[0] && (
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed border-l-2 border-[var(--border-strong)] pl-3">
                      {project.engineeringHighlights[0]}
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="lg:col-span-3 flex lg:flex-col items-start lg:items-end gap-2.5 pt-1">
                  <Button
                    onClick={() => openCaseStudy(project.slug)}
                    variant="secondary"
                    size="sm"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    Case Study
                  </Button>

                  <div className="flex items-center gap-3 text-xs font-mono">
                    {project.slug === 'bizzpocket' && (
                      <a
                        href="/projects/bizzpocket#themes"
                        onClick={(e) => {
                          e.preventDefault();
                          runViewTransition(() => navigate('/projects/bizzpocket#themes'));
                        }}
                        className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                      >
                        <span>11 Themes</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    )}
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span>Source</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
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
