import type { Metadata } from 'next';
import { CustomTripBanner } from '@/components/packages/CustomTripBanner';
import { PackageBrowser } from '@/components/packages/PackageBrowser';
import { Icon } from '@/components/ui/Icon';
import { PageBanner } from '@/components/ui/PageBanner';
import { T } from '@/components/ui/T';
import { CATEGORIES } from '@/data/package-types';
import { packages } from '@/data/packages';

export const metadata: Metadata = {
  title: 'Holiday Packages from Oman',
  description: 'Browse holiday packages from Oman with flights, hotels and transfers.',
};

const averageRating = packages.reduce((sum, pkg) => sum + pkg.rating, 0) / packages.length;

export default async function PackagesPage({ searchParams }: PageProps<'/packages'>) {
  const { q, cat } = await searchParams;
  const query = typeof q === 'string' ? q : '';
  const category = CATEGORIES.find((c) => c === cat);

  return (
    <main>
      <PageBanner
        image="/images/banner/muttrah.jpg"
        crumbs={[{ label: <T k="holiday_pkgs" /> }]}
        title={<T k="pk_page_title" />}
        text={<T k="pk_page_sub" />}
      >
        <div className="banner-stats">
          <span><Icon name="suitcase-rolling" /> {packages.length} packages</span>
          <span><Icon name="star" /> {averageRating.toFixed(1)} average rating</span>
        </div>
      </PageBanner>
      <section className="section section--tight-top" id="packages">
        <div className="container">
          {/* Keyed so that following a link to another search starts fresh. */}
          <PackageBrowser
            key={`${query}|${category}`}
            packages={packages}
            cardFooter="price"
            searchable
            initialQuery={query}
            initialCategory={category}
          />
        </div>
      </section>
      <CustomTripBanner />
    </main>
  );
}
