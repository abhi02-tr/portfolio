import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Lock } from 'lucide-react';
import type { PortfolioProject } from '../../types';
import { Badge } from '../ui/Badge';
import { cn, runViewTransition } from '../../lib/utils';

export interface ProjectCardProps {
  project: PortfolioProject;
  featuredLayout?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, featuredLayout = false }) => {
  const navigate = useNavigate();

  const openCaseStudy = (e: React.MouseEvent) => {
    e.preventDefault();
    runViewTransition(() => navigate(`/projects/${project.slug}`));
  };

  return (
    <article
      className={cn(
        'h-full flex flex-col justify-between border-r border-b border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors hover:bg-[var(--bg-surface)]/40 text-left group',
        featuredLayout && 'lg:p-8'
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <Badge variant="primary" size="sm">
            {project.category}
          </Badge>

          {project.evidenceStatus === 'verified' ? (
            <span
              className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700 dark:text-emerald-400"
              title="Verified with public deployment or repository"
            >
              <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
              Verified
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)]"
              title="Project details from professional experience"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              Proprietary
            </span>
          )}
        </div>

        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
          <a href={`/projects/${project.slug}`} onClick={openCaseStudy}>
            {project.title}
          </a>
        </h3>

        <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)]">
          <span>{project.role}</span>
          {project.timeline && <span> · {project.timeline}</span>}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, featuredLayout ? 6 : 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[11px] font-mono rounded bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > (featuredLayout ? 6 : 4) && (
            <span className="px-1.5 py-0.5 text-[11px] font-mono text-[var(--text-muted)]">
              +{project.technologies.length - (featuredLayout ? 6 : 4)}
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
        <a
          href={`/projects/${project.slug}`}
          onClick={openCaseStudy}
          className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent)] font-medium transition-colors"
        >
          <span>Read Case Study</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>

        <div className="flex items-center gap-3">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <span>Live</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <span>Repo</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
