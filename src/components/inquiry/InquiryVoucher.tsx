'use client';

import Image from 'next/image';
import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/data/site';
import { useCurrency, useLanguage } from '@/hooks/use-preferences';
import { formatPrice } from '@/lib/currency';
import { formatFullDate, formatMonth, todayIso } from '@/lib/dates';
import type { Voucher } from '@/lib/voucher';

export type VoucherTrip = {
  travellers: string;
  /** YYYY-MM, used when no exact date was picked. */
  month?: string | null;
  /** Total for everyone travelling, when the visitor came from a package page. */
  totalUsd?: number;
};

type FieldProps = { icon: string; variant?: 'solid' | 'regular' | 'brands'; label: string; wide?: boolean; children: ReactNode };

function Field({ icon, variant = 'regular', label, wide, children }: FieldProps) {
  return (
    <div className={`voucher-field${wide ? ' voucher-field--full' : ''}`}>
      <dt><Icon name={icon} variant={variant} /> {label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function InquiryVoucher({ voucher, trip }: { voucher: Voucher; trip: VoucherTrip }) {
  const { language, t } = useLanguage();
  const { currency } = useCurrency();
  const { package: pkg } = voucher;

  let travelDate: string = t('voucher_date_open');
  if (voucher.travelDate) travelDate = formatFullDate(voucher.travelDate, language);
  else if (trip.month) travelDate = `${t('flexible_in')} ${formatMonth(trip.month, language)}`;

  let price = { label: t('voucher_pricing'), value: t('voucher_quote') };
  if (trip.totalUsd !== undefined) price = { label: t('voucher_total'), value: formatPrice(trip.totalUsd, currency) };
  else if (pkg.priceUsd !== undefined) {
    price = { label: t('voucher_from'), value: `${formatPrice(pkg.priceUsd, currency)} ${t('per_person')}` };
  }

  return (
    <div className="voucher">
      <div className="voucher-card">
        <div className="voucher-head">
          <Image className="voucher-logo" src="/images/brand/logo-white.png" alt={site.name} width={154} height={44} loading="eager" />
          <div className="voucher-ref">
            <span>{t('voucher_ref')}</span>
            <strong dir="ltr">{voucher.reference}</strong>
          </div>
        </div>
        <div className="voucher-bar">
          <h5><Icon name="ticket" /> {t('voucher_title')}</h5>
          <span className="voucher-status">{t('voucher_status')}</span>
        </div>

        <div className="voucher-pkg">
          <div className="voucher-pkg-top">
            <Image src={pkg.image} alt="" width={168} height={136} loading="eager" />
            <div>
              <span className="voucher-pkg-label">{t('voucher_package')}</span>
              <h5><bdi>{pkg.title}</bdi></h5>
              <ul className="voucher-pkg-meta">
                <li><Icon name="location-dot" /> <bdi>{pkg.location}</bdi></li>
                <li><Icon name="clock" variant="regular" /> <bdi>{pkg.duration}</bdi></li>
                <li><Icon name="star" /> <bdi>{pkg.rating}</bdi></li>
              </ul>
            </div>
          </div>
          <p><bdi>{pkg.summary}</bdi></p>
          <ul className="voucher-incl">
            {pkg.mainInclusions.map((item) => <li key={item}><Icon name="check" /> <bdi>{item}</bdi></li>)}
          </ul>
          <div className="voucher-price"><span>{price.label}</span><strong>{price.value}</strong></div>
        </div>

        <div className="voucher-divider" aria-hidden="true" />

        <dl className="voucher-details">
          <Field icon="user" label={t('voucher_name')}><strong>{voucher.name}</strong></Field>
          <Field icon="whatsapp" variant="brands" label={t('voucher_phone')}><strong dir="ltr">{voucher.phone}</strong></Field>
          <Field icon="envelope" label={t('voucher_email')}>{voucher.email}</Field>
          <Field icon="calendar" label={t('f_date')}>{travelDate}</Field>
          <Field icon="user-group" variant="solid" label={t('f_travellers')}>{trip.travellers}</Field>
          <Field icon="clock" label={t('voucher_issued')}>{formatFullDate(todayIso(), language)}</Field>
          {voucher.message && <Field icon="note-sticky" label={t('voucher_message')} wide>{voucher.message}</Field>}
        </dl>

        <div className="voucher-foot">
          <span><Icon name="headset" /> {t('voucher_desk')} <bdi dir="ltr">{site.phone}</bdi></span>
          <span><Icon name="envelope" variant="regular" /> {site.email}</span>
        </div>
      </div>

      {/* method="dialog" closes the popup this sits in. */}
      <form method="dialog" className="voucher-actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
          <Icon name="print" /> {t('voucher_print')}
        </button>
        <button type="submit" className="btn btn-primary btn-sm">{t('voucher_done')}</button>
      </form>
    </div>
  );
}
