import React from 'react';
import { cn } from '../../lib/utils';

export interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  tag,
  title,
  subtitle,
  align = 'left',
  action,
  className
}) => {
  return (
    <div
      className={cn(
        'mb-10 md:mb-12 pb-6 border-b border-[var(--border-subtle)]',
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'w-full',
        className
      )}
    >
      <div
        className={cn(
          'flex flex-wrap items-end gap-4 justify-between',
          align === 'center' && 'justify-center flex-col items-center'
        )}
      >
        <div className="max-w-3xl">
          {tag && (
            <div className="text-[11px] font-mono tracking-[0.14em] uppercase text-[var(--accent)] mb-2.5">
              {tag}
            </div>
          )}
          <h2 className="text-[clamp(1.75rem,1.25rem+2vw,2.65rem)] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.15]">
            {title}
          </h2>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {subtitle && (
        <p
          className={cn(
            'mt-3.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[65ch]',
            align === 'center' && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
