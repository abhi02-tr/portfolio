import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { profileData } from '../../data/profile';
import { navItems, type NavItem } from '../../data/navigation';
import { runViewTransition } from '../../lib/utils';

export const SiteFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault();
    if (item.isAnchor) {
      const sectionId = item.path.replace('/#', '').replace('#', '');
      if (location.pathname === '/') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', `#${sectionId}`);
        }
      } else {
        runViewTransition(() => navigate(`/?section=${sectionId}`));
      }
    } else {
      runViewTransition(() => navigate(item.path));
    }
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 text-[var(--text-secondary)] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[var(--border-subtle)]">
          {/* Identity */}
          <div className="md:col-span-6 space-y-3 text-left">
            <div className="font-semibold text-base text-[var(--text-primary)] tracking-tight">
              {profileData.name}
            </div>
            <p className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
              Full-stack software engineer focused on Node.js backends, relational data modeling, offline-tolerant sync, and third-party operational integrations.
            </p>
            <div className="text-xs font-mono text-[var(--text-muted)]">
              Based in {profileData.location}
            </div>
          </div>

          {/* Index */}
          <div className="md:col-span-3 space-y-2.5 text-left">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Index
            </h3>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item)}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-2.5 text-left">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub (@{profileData.githubUsername})</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              {profileData.linkedinUrl && (
                <li>
                  <a
                    href={profileData.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Colophon */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {currentYear} {profileData.name}</span>
            <span aria-hidden="true">·</span>
            <span>Typeset in Instrument Serif, Plus Jakarta Sans &amp; JetBrains Mono</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
