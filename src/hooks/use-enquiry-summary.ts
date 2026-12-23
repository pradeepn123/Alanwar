'use client';

import { useCurrency, useLanguage } from '@/hooks/use-preferences';
import { formatPrice } from '@/lib/currency';
import { formatFullDate, formatMonth } from '@/lib/dates';
import type { Enquiry } from '@/lib/enquiries';

/** Dates, travellers and price of an inquiry in the visitor's language and currency. */
export function useEnquirySummary({ voucher, trip, issuedOn }: Enquiry) {
  const { language, t } = useLanguage();
  const { currency } = useCurrency();
  const { priceUsd } = voucher.package;

  let travelDate: string = t('voucher_date_open');
  if (voucher.travelDate) travelDate = formatFullDate(voucher.travelDate, language);
  else if (trip.month) travelDate = `${t('flexible_in')} ${formatMonth(trip.month, language)}`;

  let price = { label: t('voucher_pricing'), value: t('voucher_quote') };
  if (trip.totalUsd !== undefined) price = { label: t('voucher_total'), value: formatPrice(trip.totalUsd, currency) };
  else if (priceUsd !== undefined) price = { label: t('voucher_from'), value: `${formatPrice(priceUsd, currency)} ${t('per_person')}` };

  return { travelDate, price, travellers: trip.travellers[language], issuedOn: formatFullDate(issuedOn, language) };
}
