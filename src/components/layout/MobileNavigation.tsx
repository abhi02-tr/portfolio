import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { X, Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { navItems, type NavItem } from '../../data/navigation';
import { profileData } from '../../data/profile';
import { ThemeToggle } from '../ui/ThemeToggle';
import { runViewTransition } from '../../lib/utils';

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault();
    onClose();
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

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-primary)] text-[var(--text-primary)] p-6"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
        <Link
          to="/"
          onClick={onClose}
          className="font-semibold text-base tracking-tight text-[var(--text-primary)]"
        >
          {profileData.name}
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={onClose}
            type="button"
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Nav List */}
      <nav aria-label="Mobile" className="flex flex-col divide-y divide-[var(--border-subtle)] my-auto">
        {navItems.map((item, idx) => (
          <a
            key={item.label}
            href={item.path}
            onClick={(e) => handleNavClick(e, item)}
            className="flex items-center justify-between py-4 text-xl font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <span>{item.label}</span>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              0{idx + 1}
            </span>
          </a>
        ))}
      </nav>

      {/* Bottom Contact & Socials */}
      <div className="border-t border-[var(--border-subtle)] pt-5 flex flex-wrap items-center justify-between gap-4">
        <a
          href={`mailto:${profileData.email}`}
          className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)]"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>{profileData.email}</span>
        </a>

        <div className="flex items-center gap-3">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          {profileData.linkedinUrl && (
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
