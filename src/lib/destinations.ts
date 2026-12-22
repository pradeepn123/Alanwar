import { packages } from '@/data/packages';
import { regions } from '@/data/locations';
import type { Language } from '@/hooks/use-preferences';
import { countMatches, matchesQuery } from './packages';

export type SearchOption =
  | { kind: 'place'; id: string; icon: string; label: string; detail: string }
  | { kind: 'package'; id: string; icon: string; label: string; detail: string; slug: string };

export type SearchGroup = { label: string; options: SearchOption[] };

const MAX_PACKAGES = 3;
const normalize = (text: string) => text.trim().toLowerCase();

function packageCount(count: number, language: Language) {
  if (language === 'en') return `${count} ${count === 1 ? 'package' : 'packages'}`;
  if (count === 1) return 'باقة واحدة';
  if (count === 2) return 'باقتان';
  return `${count} باقات`;
}

/** Turns a place name in either language into the words used in the package data. */
export function resolveQuery(text: string) {
  const wanted = normalize(text);
  const place = regions
    .flatMap((region) => region.places)
    .find(({ name }) => normalize(name.en) === wanted || normalize(name.ar) === wanted);
  return place?.query ?? text.trim();
}

/** Dropdown contents. An empty filter lists every place; otherwise matching packages are added. */
export function searchDestinations(filter: string, language: Language, packagesLabel: string): SearchGroup[] {
  const wanted = normalize(filter);
  const matches = (name: Record<Language, string>) =>
    normalize(name.en).includes(wanted) || normalize(name.ar).includes(wanted);

  const groups: SearchGroup[] = regions.map((region) => ({
    label: region.name[language],
    options: region.places
      .filter((place) => matches(place.name) || matches(region.name))
      .map((place) => ({
        kind: 'place',
        id: `place-${place.query.replaceAll(' ', '-')}`,
        icon: place.icon,
        label: place.name[language],
        detail: packageCount(countMatches(place.query), language),
      })),
  }));

  if (wanted) {
    groups.push({
      label: packagesLabel,
      options: packages
        .filter((pkg) => matchesQuery(pkg, resolveQuery(filter)))
        .slice(0, MAX_PACKAGES)
        .map((pkg) => ({
          kind: 'package',
          id: `package-${pkg.slug}`,
          icon: 'suitcase-rolling',
          label: pkg.title,
          detail: pkg.location,
          slug: pkg.slug,
        })),
    });
  }

  return groups.filter((group) => group.options.length > 0);
}
