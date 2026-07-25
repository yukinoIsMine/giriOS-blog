/** Reading-time estimate in whole minutes, floored at 1. ~200 wpm. */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

const LONG = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

const SHORT_MONTH_DAY = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  timeZone: 'UTC',
});

const MONTH_YEAR = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "March 4, 2026" — for the post header. */
export const formatLong = (d: Date): string => LONG.format(d);

/** "Mar 04" — for index rows, which are already grouped under a year. */
export const formatMonthDay = (d: Date): string => SHORT_MONTH_DAY.format(d);

/** "Mar 2026" — for tag rows and search results. */
export const formatMonthYear = (d: Date): string => MONTH_YEAR.format(d);

/** Machine-readable value for <time datetime>. */
export const isoDate = (d: Date): string => d.toISOString().slice(0, 10);
