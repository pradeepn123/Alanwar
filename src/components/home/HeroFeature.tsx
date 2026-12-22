'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import type { heroSlides } from '@/data/home';
import { useLanguage } from '@/hooks/use-preferences';
import { packageHref, requirePackage, shortDuration } from '@/lib/packages';

export function HeroFeature({ slide }: { slide: (typeof heroSlides)[number] }) {
  const { t } = useLanguage();
  const pkg = requirePackage(slide.packageSlug);

  return (
    <aside className="hero-feature hero-anim" aria-label="Featured package">
      <div className="hf-media">
        <Image key={pkg.slug} className="hf-swap" src={pkg.image} alt="" fill sizes="340px" />
        <span className="hf-label">{t('featured_escape')}</span>
      </div>
      <div className="hf-body hf-swap" key={pkg.slug}>
        <div className="hf-meta">
          <span><Icon name="location-dot" />{slide.label}</span>
          <span><Icon name="clock" variant="regular" />{shortDuration(pkg)}</span>
          <span><Icon name="star" />{pkg.rating.toFixed(1)}</span>
        </div>
        <h3 className="hf-title">{pkg.title}</h3>
        <div className="hf-foot">
          <div className="hf-price"><small>{t('from_pp')}</small><strong><Price usd={pkg.priceUsd} /></strong></div>
          <Link className="btn btn-sm btn-ghost-light" href={packageHref(pkg.slug)}>{t('view')} <Icon name="arrow-right" /></Link>
        </div>
      </div>
    </aside>
  );
}
