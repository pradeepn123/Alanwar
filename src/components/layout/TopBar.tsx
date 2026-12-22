'use client';

import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/data/site';
import { useCurrency, useLanguage } from '@/hooks/use-preferences';
import type { Currency } from '@/lib/currency';

const PROMO_SAVINGS: Record<Currency, string> = { OMR: 'OMR 195', USD: '$500' };

export function TopBar() {
  const { t } = useLanguage();
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-contact">
          <a href={site.phoneHref}><Icon name="phone" /> <bdi>{site.phone}</bdi></a>
          <a href={`mailto:${site.email}`}><Icon name="envelope" variant="regular" /> {site.email}</a>
        </div>
        <p className="topbar-promo">
          {t('promo')} <strong>{PROMO_SAVINGS[currency]}</strong> {t('promo2')} <Link href="/packages">{t('details')}</Link>
        </p>
        <div className="topbar-tools">
          <select className="currency-select" aria-label="Select currency" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
            <option value="OMR">OMR (ر.ع.)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
