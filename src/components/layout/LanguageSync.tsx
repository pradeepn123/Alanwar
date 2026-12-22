'use client';

import { useLayoutEffect } from 'react';
import { useLanguage } from '@/hooks/use-preferences';

/** Keeps <html lang dir> in step with the chosen language. */
export function LanguageSync() {
  const { language } = useLanguage();

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  return null;
}
