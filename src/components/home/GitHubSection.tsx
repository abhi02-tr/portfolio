import React, { useEffect, useState } from 'react';
import { Star, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { fetchGitHubRepos } from '../../lib/github';
import type { GitHubRepo } from '../../types';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { ScrollReveal } from '../ui/ScrollReveal';
import { formatDate } from '../../lib/utils';

export const GitHubSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetchGitHubRepos();
        if (mounted) {
          setRepos(res.repos);
          setIsFallback(res.isFallback);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="py-16 md:py-24 bg-[var(--bg-surface)]/45 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <SectionHeading
            tag="06 / Open Source"
            title="Public Repositories"
            subtitle={
              isFallback
                ? 'Selected public repositories from GitHub.'
                : `Live public repositories fetched from @${profileData.githubUsername}.`
            }
            action={
              <Button
                href={profileData.githubUrl}
                isExternal
                variant="outline"
                size="sm"
                leftIcon={<GithubIcon className="w-3.5 h-3.5" />}
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                @{profileData.githubUsername}
              </Button>
            }
          />
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--border-subtle)]">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-44 p-6 border-r border-b border-[var(--border-subtle)] bg-[var(--bg-card)] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--border-subtle)] bg-[var(--bg-card)]">
            {repos.slice(0, 3).map((repo, idx) => (
              <ScrollReveal key={repo.id} delayMs={idx * 60}>
                <article className="h-full p-6 border-r border-b border-[var(--border-subtle)] flex flex-col justify-between gap-5 text-left group">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1"
                        >
                          <span>{repo.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                        </a>
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {repo.description || 'Public GitHub repository for developer utilities and algorithms.'}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="text-[var(--text-primary)]">{repo.language}</span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3 h-3" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                    </div>
                    <span>{formatDate(repo.updated_at)}</span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
