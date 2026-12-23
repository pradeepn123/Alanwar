import type { TranslationKey } from '@/i18n/en';

export const accountSections: { href: string; label: TranslationKey; icon: string; variant?: 'solid' | 'regular' }[] = [
  { href: '/account', label: 'acct_profile', icon: 'user', variant: 'regular' },
  { href: '/account/enquiries', label: 'acct_enquiries', icon: 'ticket' },
  { href: '/account/edit', label: 'acct_edit', icon: 'pen-to-square' },
  { href: '/account/password', label: 'acct_password', icon: 'lock' },
];
