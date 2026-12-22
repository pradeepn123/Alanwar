import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BookingCard } from '@/components/package-details/BookingCard';
import { DetailTabs } from '@/components/package-details/DetailTabs';
import { Gallery } from '@/components/package-details/Gallery';
import { packageTabs } from '@/components/package-details/packageTabs';
import { ShareButton } from '@/components/package-details/ShareButton';
import { PackageCard } from '@/components/packages/PackageCard';
import { WishlistButton } from '@/components/packages/WishlistButton';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Icon } from '@/components/ui/Icon';
import { SectionHead } from '@/components/ui/SectionHead';
import { T } from '@/components/ui/T';
import { TextLink } from '@/components/ui/TextLink';
import { packages } from '@/data/packages';
import { getPackage, getRelatedPackages, longDuration } from '@/lib/packages';

export const dynamicParams = false;

export function generateStaticParams() {
  return packages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/packages/[slug]'>): Promise<Metadata> {
  const pkg = getPackage((await params).slug);
  if (!pkg) return {};
  return { title: pkg.title, description: `${pkg.title}: ${longDuration(pkg)} in ${pkg.location}. Itinerary, inclusions and prices.` };
}

export default async function PackagePage({ params }: PageProps<'/packages/[slug]'>) {
  const pkg = getPackage((await params).slug);
  if (!pkg) notFound();

  return (
    <main className="detail-page">
      <div className="container">
        <Breadcrumb crumbs={[{ label: <T k="holiday_pkgs" />, href: '/packages' }, { label: pkg.title }]} />

        <div className="detail-header">
          <div>
            <h1>{pkg.title}</h1>
            <div className="detail-chips">
              <span className="chip chip--gold"><Icon name="star" /> {pkg.rating.toFixed(1)} ({pkg.reviews} reviews)</span>
              <span className="chip"><Icon name="location-dot" /> {pkg.location}</span>
              <span className="chip"><Icon name="clock" variant="regular" /> {longDuration(pkg)}</span>
              <span className="chip"><Icon name="passport" /> Visa assistance</span>
            </div>
          </div>
          <div className="detail-actions">
            <ShareButton title={pkg.title} />
            <WishlistButton slug={pkg.slug} className="icon-btn" />
          </div>
        </div>

        <Gallery photos={pkg.gallery} />

        <div className="detail-layout">
          <DetailTabs tabs={packageTabs(pkg)} />
          <BookingCard title={pkg.title} priceUsd={pkg.priceUsd} nights={pkg.nights} />
        </div>

        <section className="related" aria-label="You may also like">
          <SectionHead
            eyebrow="Keep exploring"
            title="You may also like"
            action={<TextLink href="/packages"><T k="view_all" /></TextLink>}
          />
          <div className="pkg-grid">
            {getRelatedPackages(pkg.slug).map((related, i) => (
              <PackageCard key={related.slug} pkg={related} footer="price" position={i} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
