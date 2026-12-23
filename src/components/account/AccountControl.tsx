'use client';

import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { useAccount } from '@/hooks/use-account';
import { useLanguage } from '@/hooks/use-preferences';
import { AccountMenu } from './AccountMenu';
import { AuthDialog } from './AuthDialog';

/** Header control: opens the sign-in popup, or the account menu once signed in. */
export function AccountControl() {
  const { account } = useAccount();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  if (account) return <AccountMenu account={account} />;

  return (
    <>
      <button type="button" className="account-btn" aria-label={t('sign_in')} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Icon name="user" variant="regular" /> <span>{t('sign_in')}</span>
      </button>
      <AuthDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
