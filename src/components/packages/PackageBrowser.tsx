'use client';

import { useState } from 'react';
import { InquiryButton } from '@/components/inquiry/InquiryButton';
import { DestinationSearch } from '@/components/search/DestinationSearch';
import { Icon } from '@/components/ui/Icon';
import { CATEGORIES, type Category, type HolidayPackage } from '@/data/package-types';
import { useLanguage } from '@/hooks/use-preferences';
import { resolveQuery } from '@/lib/destinations';
import { matchesQuery } from '@/lib/packages';
import { PackageCard } from './PackageCard';

type Sort = keyof typeof SORTS;
type Compare = (a: HolidayPackage, b: HolidayPackage) => number;

const SORTS = {
  recommended: { label: 'Recommended', compare: () => 0 },
  'price-asc': { label: 'Price: low to high', compare: (a, b) => a.priceUsd - b.priceUsd },
  'price-desc': { label: 'Price: high to low', compare: (a, b) => b.priceUsd - a.priceUsd },
  'days-asc': { label: 'Shortest trip', compare: (a, b) => a.days - b.days },
  'days-desc': { label: 'Longest trip', compare: (a, b) => b.days - a.days },
} satisfies Record<string, { label: string; compare: Compare }>;

type PackageBrowserProps = {
  packages: HolidayPackage[];
  cardFooter: 'itinerary' | 'price';
  /** Adds the search box, sorting and result count. */
  searchable?: boolean;
  initialQuery?: string;
  initialCategory?: Category;
};

export function PackageBrowser({ packages, cardFooter, searchable, initialQuery = '', initialCategory }: PackageBrowserProps) {
  const [category, setCategory] = useState<Category | 'all'>(initialCategory ?? 'all');
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<Sort>('recommended');
  const { t } = useLanguage();

  const trimmedQuery = query.trim();
  const searchWords = resolveQuery(query);
  const results = packages
    .filter((pkg) => category === 'all' || pkg.categories.includes(category))
    .filter((pkg) => matchesQuery(pkg, searchWords))
    .sort(SORTS[sort].compare);

  const reset = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <>
      <div className="filter-bar">
        <div className="filter-pills" role="group" aria-label="Filter packages">
          {(['all', ...CATEGORIES] as const).map((option) => (
            <button
              key={option}
              type="button"
              className={`filter-pill${option === category ? ' active' : ''}`}
              aria-pressed={option === category}
              onClick={() => setCategory(option)}
            >
              {t(`f_${option}`)}
            </button>
          ))}
        </div>
        {searchable && (
          <div className="toolbar-right">
            <div className="search-input">
              <label className="sr-only" htmlFor="packageSearch">{t('search_packages')}</label>
              <Icon name="magnifying-glass" />
              <DestinationSearch id="packageSearch" value={query} onChange={setQuery} placeholder={t('search_packages')} />
            </div>
            <select className="sort-select" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              {Object.entries(SORTS).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
        )}
      </div>
      {searchable && (
        <p className="results-count" aria-live="polite">
          Showing <strong>{results.length}</strong> {results.length === 1 ? 'package' : 'packages'}
          {trimmedQuery && ` for “${trimmedQuery}”`}
        </p>
      )}
      {results.length > 0 ? (
        <div className="pkg-grid">
          {results.map((pkg, i) => <PackageCard key={pkg.slug} pkg={pkg} footer={cardFooter} position={i} />)}
        </div>
      ) : (
        <div className="empty-state">
          <Icon name="compass" />
          <h3>No packages match that search</h3>
          <p>Try another destination, or ask us to build a custom trip for you.</p>
          <div className="btn-row btn-row--center">
            <button type="button" className="btn btn-outline" onClick={reset}>Show all packages</button>
            <InquiryButton className="btn-primary">Build a custom trip</InquiryButton>
          </div>
        </div>
      )}
    </>
  );
}
