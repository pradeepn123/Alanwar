'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { accountSections } from '@/data/account-sections';
import { useEnquiries } from '@/hooks/use-account';
import { useLanguage } from '@/hooks/use-preferences';
import { signOut, type Account } from '@/lib/accounts';

function initials(name: string) {
  const words = name.split(/\s+/).filter(Boolean);
  return words.slice(0, 2).map((word) => [...word][0]).join('').toUpperCase();
}

export function AccountNav({ account }: { account: Account }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const count = useEnquiries().length;

  return (
    <>
      <div className="acct-user">
        <span className="acct-avatar" aria-hidden="true">{initials(account.name)}</span>
        <div><strong>{account.name}</strong><span>{account.email}</span></div>
      </div>
      <nav className="policy-nav" aria-label={t('acct_title')}>
        {accountSections.map(({ href, label, icon, variant }) => (
          <Link key={href} href={href} scroll={false} className={`policy-nav-btn${pathname === href ? ' active' : ''}`} aria-current={pathname === href ? 'page' : undefined}>
            <Icon name={icon} variant={variant} /> {t(label)}
            {href === '/account/enquiries' && <span className="acct-count">{count}</span>}
          </Link>
        ))}
        <button type="button" className="policy-nav-btn acct-signout" onClick={signOut}>
          <Icon name="right-from-bracket" /> {t('sign_out')}
        </button>
      </nav>
    </>
  );
}
