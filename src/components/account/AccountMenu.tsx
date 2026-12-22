'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { packages } from '@/data/packages';
import { useAccount, useLanguage, useSavedSlugs, type Account } from '@/hooks/use-preferences';
import { packageHref } from '@/lib/packages';

export function AccountMenu({ account }: { account: Account }) {
  const { setAccount } = useAccount();
  const { slugs } = useSavedSlugs();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const displayName = account.name || account.email.split('@')[0];
  const saved = packages.filter((pkg) => slugs.includes(pkg.slug));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="account" ref={ref}>
      <button type="button" className="account-btn" aria-label={`${t('account')}: ${displayName}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        <b className="account-avatar" aria-hidden="true">{displayName.charAt(0).toUpperCase()}</b>
        <span>{displayName.split(' ')[0]}</span>
      </button>
      {open && (
        <div className="account-menu">
          <div className="account-head"><strong>{displayName}</strong><small>{account.email}</small></div>
          <div className="account-saved">
            <p><Icon name="heart" /> {t('account_saved')} ({saved.length})</p>
            {saved.map((pkg) => (
              <Link key={pkg.slug} href={packageHref(pkg.slug)} onClick={() => setOpen(false)}>{pkg.title}</Link>
            ))}
            {saved.length === 0 && <small>{t('account_saved_none')}</small>}
          </div>
          <button type="button" className="account-signout" onClick={() => setAccount(null)}>
            <Icon name="arrow-right-from-bracket" /> {t('sign_out')}
          </button>
        </div>
      )}
    </div>
  );
}
