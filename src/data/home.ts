import type { TranslationKey } from '@/i18n/en';

export const heroSlides = [
  { label: 'Gulf of Oman', image: '/images/hero/gulf.jpg', alt: 'Domed mosque on a cliff above misty mountains at dusk', packageSlug: 'oman-experience-4x4-round-tour' },
  { label: 'Arabian Desert', image: '/images/hero/mosque.jpg', alt: 'White mosque at sunset in the Omani desert', packageSlug: 'highlights-of-oman' },
  { label: 'Dubai, UAE', image: '/images/hero/dubai.jpg', alt: 'Dubai skyline seen through ornate arches', packageSlug: 'dubai-abu-dhabi-family-getaway' },
];

export const heroWords = {
  en: ['Muscat.', 'Salalah.', 'Dubai.', 'the Maldives.'],
  ar: ['مسقط.', 'صلالة.', 'دبي.', 'المالديف.'],
};

export const popularSearches = ['Muscat', 'Salalah', 'Dubai', 'Maldives'];

type IconText = { icon: string; title: TranslationKey; text: TranslationKey };

export const trustPoints: IconText[] = [
  { icon: 'award', title: 't1', text: 't1s' },
  { icon: 'suitcase-rolling', title: 't2', text: 't2s' },
  { icon: 'hotel', title: 't3', text: 't3s' },
  { icon: 'headset', title: 't4', text: 't4s' },
];

export const processSteps: (IconText & { variant?: 'regular' })[] = [
  { icon: 'comments', variant: 'regular', title: 'p1', text: 'p1s' },
  { icon: 'file-invoice', title: 'p2', text: 'p2s' },
  { icon: 'shield-halved', title: 'p3', text: 'p3s' },
  { icon: 'plane-departure', title: 'p4', text: 'p4s' },
];

export const companyValues: TranslationKey[] = ['c1', 'c2', 'c3', 'c4'];

export const destinations: { name: string; query: string; image: string; tagline: string; size?: 'xl' | 'wide' }[] = [
  { name: 'Muscat', query: 'muscat', image: '/images/dest/muscat.jpg', tagline: 'Grand mosques, souqs & the corniche', size: 'xl' },
  { name: 'Salalah', query: 'salalah', image: '/images/dest/salalah.jpg', tagline: 'Monsoon greenery & white beaches' },
  { name: 'Dubai & Abu Dhabi', query: 'dubai', image: '/images/dest/uae.jpg', tagline: 'Family fun, UAE visa included' },
  { name: 'Thailand', query: 'thailand', image: '/images/dest/thailand.jpg', tagline: 'Phuket & Krabi island hopping' },
  { name: 'Singapore', query: 'singapore', image: '/images/dest/singapore.jpg', tagline: 'The jewel of Southeast Asia' },
  { name: 'Maldives', query: 'maldives', image: '/images/dest/maldives.jpg', tagline: 'Overwater villas & reef lagoons', size: 'wide' },
];

export const blogPosts = [
  { title: 'Arabian Wonders | Journey Through Oman, Dubai & Abu Dhabi', category: 'Travel Guide', minutes: 5, image: '/images/blog/arabian-wonders.jpg', alt: 'Visitor in a white marble mosque courtyard', href: '/packages' },
  { title: 'Wonders of Oman and Dubai | FREE Visa Offer', category: 'Offers', minutes: 4, image: '/images/blog/wonders-oman-dubai.jpg', alt: 'Hot air balloons over desert dunes', href: '/packages' },
  { title: 'Top 5 Hidden Wadis & Emerald Pools Near Muscat', category: 'Adventure', minutes: 6, image: '/images/blog/emerald-cove.jpg', alt: 'Emerald cove between sandstone cliffs', href: '/packages?q=muscat' },
];
