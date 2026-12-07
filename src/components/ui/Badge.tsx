import React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'purple' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  className,
  icon
}) => {
  const variantStyles = {
    default: 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    primary: 'bg-[var(--accent-soft)] text-[var(--accent)] border-transparent',
    success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-800 dark:text-amber-400 border-amber-500/20',
    purple: 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)]',
    outline: 'bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)]',
  };

  const sizeStyles = {
    sm: 'text-[11px] font-mono px-2 py-0.5 rounded',
    md: 'text-xs font-mono px-2.5 py-1 rounded',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border leading-tight',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
