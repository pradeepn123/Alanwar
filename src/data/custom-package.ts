import type { VoucherPackage } from '@/lib/voucher';
import { CUSTOM_PACKAGE } from './site';

/** Shown on the voucher when the visitor asks for a trip of their own instead of a listed package. */
export const customPackage: VoucherPackage = {
  title: CUSTOM_PACKAGE,
  image: '/images/dest/desert.jpg',
  location: 'Tailor-Made Destination',
  duration: 'Flexible Dates & Nights',
  rating: '4.9 (Muscat Concierge)',
  summary: 'Bespoke holiday itinerary designed around your preferred destination, travel dates, hotel tier, and budget.',
  mainInclusions: ['Custom Flights & Hotels', 'Private Airport Transfers', 'Visa Assistance', '24/7 Muscat Travel Support'],
};
