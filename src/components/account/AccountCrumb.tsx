'use client';

import { usePathname } from 'next/navigation';
import { accountSections } from '@/data/account-sections';
import { useLanguage } from '@/hooks/use-preferences';

/** Name of the open account section, for the breadcrumb. */
export function AccountCrumb() {
  const pathname = usePathname();
  const { t } = useLanguage();
  return t(accountSections.find(({ href }) => href === pathname)?.label ?? 'acct_title');
}
