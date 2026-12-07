export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    textArea.remove();
    return successful;
  } catch (err) {
    console.error('Failed to copy to clipboard', err);
    return false;
  }
}

/**
 * Wraps SPA route transitions with View Transitions API when supported,
 * and routes focus to the main landmark after the DOM updates.
 */
export function runViewTransition(update: () => void): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };

  const focusMain = () => {
    requestAnimationFrame(() => {
      const main = document.getElementById('main-content');
      main?.focus({ preventScroll: true });
    });
  };

  if (!doc.startViewTransition || prefersReduced) {
    update();
    focusMain();
    return;
  }

  const transition = doc.startViewTransition(() => {
    update();
  });
  transition.finished.finally(focusMain);
}

function parseYearMonth(ym: string): { year: number; month: number } {
  const [y, m] = ym.split('-').map(Number);
  return { year: y, month: m };
}

export function getExperienceMonths(
  startDate: string,
  endDate?: string,
  now: Date = new Date()
): number {
  const start = parseYearMonth(startDate);
  const end = endDate
    ? parseYearMonth(endDate)
    : { year: now.getFullYear(), month: now.getMonth() + 1 };

  const diff = (end.year - start.year) * 12 + (end.month - start.month);
  return Math.max(1, diff);
}

export function formatExperienceDuration(
  startDate: string,
  endDate?: string,
  now: Date = new Date()
): string {
  const totalMonths = getExperienceMonths(startDate, endDate, now);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
  return parts.join(' ') || '1 mo';
}

export function getTotalExperienceLabel(
  experiences: { startDate: string; endDate?: string }[],
  now: Date = new Date()
): string {
  if (experiences.length === 0) return '0 yrs';

  // Merge intervals or sum non-overlapping months
  const totalMonths = experiences.reduce(
    (sum, exp) => sum + getExperienceMonths(exp.startDate, exp.endDate, now),
    0
  );

  if (totalMonths < 12) {
    return `${totalMonths} ${totalMonths === 1 ? 'mo' : 'mos'}`;
  }

  const years = Math.floor(totalMonths / 12);
  return `${years}+ yrs`;
}
