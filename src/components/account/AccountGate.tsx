'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { HelpCard } from '@/components/ui/HelpCard';
import { Icon } from '@/components/ui/Icon';
import { useAccount } from '@/hooks/use-account';
import { useLanguage } from '@/hooks/use-preferences';
import { AccountNav } from './AccountNav';
import { AuthDialog } from './AuthDialog';

/** The dashboard frame when signed in, otherwise an invitation to sign in. */
export function AccountGate({ children }: { children: ReactNode }) {
  const { account, ready } = useAccount();
  const { t } = useLanguage();
  const [authOpen, setAuthOpen] = useState(false);

  if (!ready) return <div className="container acct-waiting" aria-busy="true"><Icon name="spinner" className="fa-spin" /></div>;

  if (!account) {
    return (
      <div className="container">
        <div className="acct-guest">
          <span className="acct-guest-icon"><Icon name="circle-user" variant="regular" /></span>
          <h2>{t('acct_guest_title')}</h2>
          <p>{t('acct_guest_sub')}</p>
          <div className="btn-row">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => setAuthOpen(true)}>{t('acct_guest_btn')}</button>
            <Link href="/packages" className="btn btn-outline btn-lg">{t('explore_pkgs')}</Link>
          </div>
        </div>
        <AuthDialog open={authOpen} onClose={() => setAuthOpen(false)} />
      </div>
    );
  }

  return (
    // The key gives a different account fresh forms.
    <div className="container policy-layout" key={account.id}>
      <aside className="policy-sidebar">
        <AccountNav account={account} />
        <HelpCard />
      </aside>
      <article className="policy-card">{children}</article>
    </div>
  );
}
