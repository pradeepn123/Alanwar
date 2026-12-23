import type { Language } from '@/hooks/use-preferences';

const pad = (n: number) => String(n).padStart(2, '0');
const LOCALES: Record<Language, string> = { en: 'en-GB', ar: 'ar-u-nu-latn' };

const toDate = (iso: string) => new Date(`${iso}T00:00`);
const toIso = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** Today as YYYY-MM-DD in the visitor's own time zone. */
export const todayIso = () => toIso(new Date());

export function addDays(iso: string, days: number) {
  const date = toDate(iso);
  date.setDate(date.getDate() + days);
  return toIso(date);
}

/** Same day in another month, or that month's last day when it is shorter. */
export function addMonths(iso: string, months: number) {
  const date = toDate(iso);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, daysInMonth));
  return toIso(date);
}

/** Days of a YYYY-MM month for a Sunday-first grid, with nulls before the 1st. */
export function calendarDays(month: string): (string | null)[] {
  const first = toDate(`${month}-01`);
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const blanks = Array.from({ length: first.getDay() }, () => null);
  return [...blanks, ...Array.from({ length: count }, (_, i) => `${month}-${pad(i + 1)}`)];
}

/** Weekday names, Sunday first (the start of the week in Oman). */
export function weekdayNames(language: Language) {
  // 1 January 2023 was a Sunday.
  return Array.from({ length: 7 }, (_, i) =>
    new Date(2023, 0, i + 1).toLocaleDateString(LOCALES[language], { weekday: language === 'ar' ? 'narrow' : 'short' }),
  );
}

/** For example "Thu, 11 Feb 2027", or "11 Feb" when `short` is set. */
export function formatDate(iso: string, language: Language = 'en', short = false) {
  return toDate(iso).toLocaleDateString(LOCALES[language], {
    day: 'numeric',
    month: 'short',
    ...(!short && { weekday: 'short', year: 'numeric' }),
  });
}

/** For example "11 Feb 2027". */
export const formatFullDate = (iso: string, language: Language = 'en') =>
  toDate(iso).toLocaleDateString(LOCALES[language], { day: 'numeric', month: 'short', year: 'numeric' });

/** The current month and the ones after it, as YYYY-MM. */
export function upcomingMonths(count = 12) {
  const now = new Date();
  return Array.from({ length: count }, (_, i) => {
    const month = new Date(now.getFullYear(), now.getMonth() + i, 1);
    return `${month.getFullYear()}-${pad(month.getMonth() + 1)}`;
  });
}

/** Formats a YYYY-MM month, with the year unless `monthOnly` is set. */
export function formatMonth(month: string, language: Language = 'en', monthOnly = false) {
  return new Date(`${month}-01T00:00`).toLocaleDateString(LOCALES[language], {
    month: 'long',
    year: monthOnly ? undefined : 'numeric',
  });
}
