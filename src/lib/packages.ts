import { packages } from '@/data/packages';
import type { HolidayPackage } from '@/data/package-types';

export const packageHref = (slug: string) => `/packages/${slug}`;
export const searchHref = (query: string) => `/packages?q=${encodeURIComponent(query)}`;

export function getPackage(slug: string) {
  return packages.find((pkg) => pkg.slug === slug);
}

/** Like `getPackage`, for slugs written in our own data files. */
export function requirePackage(slug: string): HolidayPackage {
  const pkg = getPackage(slug);
  if (!pkg) throw new Error(`Unknown package slug: ${slug}`);
  return pkg;
}

export function getRelatedPackages(slug: string, limit = 4) {
  return packages.filter((pkg) => pkg.slug !== slug).slice(0, limit);
}

const toWords = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

/**
 * True when every word of the query starts a word in the package's text.
 * Matching word starts keeps "oman" from finding "romantic".
 */
export function matchesQuery(pkg: HolidayPackage, query: string) {
  const packageWords = toWords(`${pkg.title} ${pkg.location} ${pkg.keywords}`);
  return toWords(query).every((word) => packageWords.some((candidate) => candidate.startsWith(word)));
}

export const countMatches = (query: string) => packages.filter((pkg) => matchesQuery(pkg, query)).length;

export const shortDuration = (pkg: HolidayPackage) => `${pkg.days}D / ${pkg.nights}N`;
export const longDuration = (pkg: HolidayPackage) => `${pkg.days} Days • ${pkg.nights} Nights`;
