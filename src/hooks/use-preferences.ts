'use client';

import { useSyncExternalStore } from 'react';
import { ar } from '@/i18n/ar';
import { en, type TranslationKey } from '@/i18n/en';
import type { Currency } from '@/lib/currency';
import { createPersistentStore, type PersistentStore } from '@/lib/persistent-store';

export type Language = 'en' | 'ar';
/** `name` and `phone` are empty when only the email is known. Accounts saved before phone was added lack it. */
export type Account = { name: string; email: string; phone?: string };

const isLanguage = (v: unknown): v is Language => v === 'en' || v === 'ar';
const isCurrency = (v: unknown): v is Currency => v === 'OMR' || v === 'USD';
const isSlugList = (v: unknown): v is string[] => Array.isArray(v) && v.every((s) => typeof s === 'string');
const isAccount = (v: unknown): v is Account | null =>
  v === null || (typeof v === 'object' && 'name' in v && 'email' in v && typeof v.name === 'string' && typeof v.email === 'string' && (!('phone' in v) || typeof v.phone === 'string'));

const languageStore = createPersistentStore<Language>('alanwar.language', 'en', isLanguage);
const currencyStore = createPersistentStore<Currency>('alanwar.currency', 'OMR', isCurrency);
const wishlistStore = createPersistentStore<string[]>('alanwar.wishlist', [], isSlugList);
const accountStore = createPersistentStore<Account | null>('alanwar.account', null, isAccount);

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

export function useSavedSlugs() {
  const [slugs, setSlugs] = useStore(wishlistStore);
  return { slugs, setSlugs };
}

export function useWishlist(slug: string) {
  const { slugs, setSlugs } = useSavedSlugs();
  const saved = slugs.includes(slug);
  return { saved, toggle: () => setSlugs(saved ? slugs.filter((s) => s !== slug) : [...slugs, slug]) };
}

export function useAccount() {
  const [account, setAccount] = useStore(accountStore);
  return { account, setAccount };
}
