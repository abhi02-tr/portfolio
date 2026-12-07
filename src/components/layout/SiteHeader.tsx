import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { navItems, type NavItem } from '../../data/navigation';
import { profileData } from '../../data/profile';
import { ThemeToggle } from '../ui/ThemeToggle';
import { MobileNavigation } from './MobileNavigation';
import { cn, runViewTransition } from '../../lib/utils';

export const SiteHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      if (location.pathname === '/') {
        const sections = ['overview', 'projects', 'experience', 'skills', 'contact'];
        const scrollPosition = window.scrollY + 140;

        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(section);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault();
    if (item.isAnchor) {
      const sectionId = item.path.replace('/#', '').replace('#', '');
      if (location.pathname === '/') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', `#${sectionId}`);
          setActiveSection(sectionId);
        }
      } else {
        runViewTransition(() => navigate(`/?section=${sectionId}`));
      }
    } else {
      runViewTransition(() => navigate(item.path));
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 border-b border-[var(--border-subtle)] transition-colors duration-200',
          isScrolled
            ? 'bg-[var(--bg-primary)]/95 backdrop-blur-md'
            : 'bg-[var(--bg-primary)]'
        )}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4">
            {/* Wordmark */}
            <Link
              to="/"
              onClick={(e) => {
                if (location.pathname !== '/') {
                  e.preventDefault();
                  runViewTransition(() => navigate('/'));
                }
              }}
              className="flex items-baseline gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded px-1 -ml-1"
            >
              <span className="font-semibold text-sm sm:text-base tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                {profileData.name}
              </span>
              <span className="hidden sm:inline text-[11px] font-mono text-[var(--text-muted)]">
                / Backend &amp; Full-Stack
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const isHome = location.pathname === '/';
                const sectionName = item.path.replace('/#', '');
                const isActive =
                  (item.isAnchor && isHome && activeSection === sectionName) ||
                  (!item.isAnchor &&
                    (location.pathname === item.path ||
                      (item.path === '/projects' && location.pathname.startsWith('/projects'))));

                return (
                  <a
                    key={item.label}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative py-1 text-xs font-mono tracking-wide uppercase transition-colors cursor-pointer',
                      isActive
                        ? 'text-[var(--text-primary)] font-semibold'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[var(--accent)]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Utility Controls */}
            <div className="flex items-center gap-2">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              {profileData.linkedinUrl && (
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNavigation isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
};
