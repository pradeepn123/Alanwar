import type { Language } from '@/hooks/use-preferences';

export type LocalizedText = Record<Language, string>;

export type Place = {
  name: LocalizedText;
  icon: string;
  /** Words looked up in the package data (see `matchesQuery`). */
  query: string;
};

export type Region = { name: LocalizedText; places: Place[] };

/** Places offered by the destination search, grouped as they appear in the dropdown. */
export const regions: Region[] = [
  {
    name: { en: 'Oman', ar: 'سلطنة عُمان' },
    places: [
      { name: { en: 'All of Oman', ar: 'كل عُمان' }, icon: 'earth-asia', query: 'Oman' },
      { name: { en: 'Muscat', ar: 'مسقط' }, icon: 'mosque', query: 'Muscat' },
      { name: { en: 'Salalah', ar: 'صلالة' }, icon: 'umbrella-beach', query: 'Salalah' },
      { name: { en: 'Nizwa', ar: 'نزوى' }, icon: 'landmark', query: 'Nizwa' },
      { name: { en: 'Sur', ar: 'صور' }, icon: 'ship', query: 'Sur' },
      { name: { en: 'Jabal Shams', ar: 'جبل شمس' }, icon: 'mountain', query: 'Jabal Shams' },
      { name: { en: 'Wahiba Sands', ar: 'رمال وهيبة' }, icon: 'sun', query: 'Wahiba Sands' },
    ],
  },
  {
    name: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' },
    places: [
      { name: { en: 'Dubai', ar: 'دبي' }, icon: 'city', query: 'Dubai' },
      { name: { en: 'Abu Dhabi', ar: 'أبوظبي' }, icon: 'mosque', query: 'Abu Dhabi' },
    ],
  },
  {
    name: { en: 'Thailand', ar: 'تايلاند' },
    places: [
      { name: { en: 'Phuket', ar: 'بوكيت' }, icon: 'umbrella-beach', query: 'Phuket' },
      { name: { en: 'Krabi', ar: 'كرابي' }, icon: 'water', query: 'Krabi' },
    ],
  },
  {
    name: { en: 'More destinations', ar: 'وجهات أخرى' },
    places: [
      { name: { en: 'Singapore', ar: 'سنغافورة' }, icon: 'city', query: 'Singapore' },
      { name: { en: 'Maldives', ar: 'المالديف' }, icon: 'umbrella-beach', query: 'Maldives' },
    ],
  },
];
