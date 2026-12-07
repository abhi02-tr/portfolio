import type { PortfolioProject } from '../../types';
import { ProjectCard } from './ProjectCard';
import { FolderSearch } from 'lucide-react';

export interface ProjectGridProps {
  projects: PortfolioProject[];
  emptyMessage?: string;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  emptyMessage = 'No projects matched your criteria.',
}) => {
  if (projects.length === 0) {
    return (
      <div className="py-16 text-center rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/40">
        <FolderSearch className="w-8 h-8 text-[var(--text-muted)] mx-auto mb-3" />
        <h4 className="text-base font-semibold text-[var(--text-primary)]">No projects found</h4>
        <p className="mt-1 text-xs text-[var(--text-secondary)] max-w-sm mx-auto">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border-subtle)]">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
};
