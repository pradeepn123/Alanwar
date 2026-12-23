'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { accountSections } from '@/data/account-sections';
import { useLanguage } from '@/hooks/use-preferences';
import { signOut, type Account } from '@/lib/accounts';

export function AccountMenu({ account }: { account: Account }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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
      <button type="button" className="account-btn" aria-label={`${t('account')}: ${account.name}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        <b className="account-avatar" aria-hidden="true">{account.name.charAt(0).toUpperCase()}</b>
        <span>{account.name.split(' ')[0]}</span>
      </button>
      {open && (
        <div className="account-menu">
          <div className="account-head"><strong>{account.name}</strong><small>{account.email}</small></div>
          {accountSections.map(({ href, label, icon, variant }) => (
            <Link key={href} href={href} className="account-link" onClick={() => setOpen(false)}><Icon name={icon} variant={variant} /> {t(label)}</Link>
          ))}
          <button type="button" className="account-signout" onClick={signOut}>
            <Icon name="arrow-right-from-bracket" /> {t('sign_out')}
          </button>
        </div>
      )}
    </div>
  );
}
