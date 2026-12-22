import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { T } from '@/components/ui/T';
import type { HolidayPackage } from '@/data/package-types';
import { packageHref, shortDuration } from '@/lib/packages';

type PackageCardProps = {
  pkg: HolidayPackage;
  position?: number;
};

export function PackageCard({ pkg, position = 0 }: PackageCardProps) {
  const href = packageHref(pkg.slug);
  return (
    <article className={`pkg-card reveal reveal-d${position % 4}`}>
      <Link className="pkg-media" href={href} tabIndex={-1} aria-hidden="true">
        <Image src={pkg.image} alt="" fill sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, (max-width: 1200px) 33vw, 300px" />
        {pkg.badge && <span className="pkg-badge">{pkg.badge}</span>}
        <span className="pkg-duration"><Icon name="clock" variant="regular" /> {shortDuration(pkg)}</span>
      </Link>
      <div className="pkg-body">
        <div className="pkg-meta">
          <span className="loc"><Icon name="location-dot" /> {pkg.location}</span>
          <span className="rating"><Icon name="star" /> {pkg.rating.toFixed(1)} <small>({pkg.reviews})</small></span>
        </div>
        <h3><Link href={href}>{pkg.title}</Link></h3>
        <ul className="pkg-incl">
          <li><Icon name="hotel" /> Hotel</li>
          <li><Icon name="van-shuttle" /> Transfers</li>
          <li>{pkg.feature}</li>
        </ul>
        <div className="pkg-foot">
          <Link className="btn btn-primary btn-sm" href={href}><T k="view_itinerary" /> <Icon name="arrow-right" /></Link>
        </div>
      </div>
    </article>
  );
}
