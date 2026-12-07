import React from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ScrollProgressBar } from './ScrollProgressBar';

export interface PageContainerProps {
  children: React.ReactNode;
}

export const PageContainer: React.FC<PageContainerProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-3 focus:py-2 focus:bg-[var(--bg-card)] focus:text-[var(--text-primary)] focus:border focus:border-[var(--border-strong)] focus:text-xs focus:font-mono"
      >
        Skip to main content
      </a>
      <ScrollProgressBar />
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-grow pt-16 outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
};
