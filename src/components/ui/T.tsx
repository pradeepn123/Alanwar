'use client';

import { useLanguage } from '@/hooks/use-preferences';
import type { TranslationKey } from '@/i18n/en';

/** Translated text. Usable inside server components. */
export function T({ k }: { k: TranslationKey }) {
  return useLanguage().t(k);
}
