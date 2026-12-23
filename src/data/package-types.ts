export const CATEGORIES = ['popular', 'beach', 'family', 'city', 'honeymoon'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Photo = { src: string; alt: string };

export type ItineraryDay = {
  title: string;
  description: string;
  transfer?: { label: string; title: string; from: string; to: string };
  photos?: Photo[];
};

export type Season = {
  name: string;
  period: string;
  rates: { group: string; total: string; perPerson: string }[];
};

export type PackageDetails = {
  overview: string;
  validity: string;
  itinerary: ItineraryDay[];
  seasons: Season[];
  ratesNote: string;
  includes: string[];
  excludes: string[];
  notes: { icon: string; text: string }[];
};

export type HolidayPackage = {
  slug: string;
  title: string;
  location: string;
  rating: number;
  reviews: number;
  days: number;
  nights: number;
  /** Lowest price per person, in US dollars. */
  priceUsd: number;
  image: string;
  gallery: Photo[];
  badge?: string;
  categories: Category[];
  /** Third label on the card, next to Hotel and Transfers. */
  feature: string;
  /** Extra words the search box should match. */
  keywords: string;
  /** One sentence and a few inclusions for the inquiry voucher. */
  summary: string;
  mainInclusions: string[];
  /** Full programme. Packages without one show an "on request" panel. */
  details?: PackageDetails;
};
