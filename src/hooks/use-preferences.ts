'use client';

import { useSyncExternalStore } from 'react';
import { ar } from '@/i18n/ar';
import { en, type TranslationKey } from '@/i18n/en';
import type { Currency } from '@/lib/currency';
import { createPersistentStore, type PersistentStore } from '@/lib/persistent-store';

export type Language = 'en' | 'ar';

const isLanguage = (v: unknown): v is Language => v === 'en' || v === 'ar';
const isCurrency = (v: unknown): v is Currency => v === 'OMR' || v === 'USD';

const languageStore = createPersistentStore<Language>('alanwar.language', 'en', isLanguage);
const currencyStore = createPersistentStore<Currency>('alanwar.currency', 'OMR', isCurrency);

function useStore<T>(store: PersistentStore<T>) {
  return [useSyncExternalStore(store.subscribe, store.get, store.getServer), store.set] as const;
}

export function useLanguage() {
  const [language, setLanguage] = useStore(languageStore);
  const dictionary = language === 'ar' ? ar : en;
  return { language, setLanguage, t: (key: TranslationKey) => dictionary[key] };
}

export function useCurrency() {
  const [currency, setCurrency] = useStore(currencyStore);
  return { currency, setCurrency };
}
