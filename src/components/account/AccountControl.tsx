'use client';

import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Modal } from '@/components/ui/Modal';
import { useAccount, useLanguage } from '@/hooks/use-preferences';
import { AccountMenu } from './AccountMenu';
import { AuthPanel } from './AuthPanel';

/** Header control: opens the sign-in popup, or the account menu once signed in. */
export function AccountControl() {
  const { account } = useAccount();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  if (account) return <AccountMenu account={account} />;

  return (
    <>
      <button type="button" className="account-btn" aria-label={t('sign_in')} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Icon name="user" variant="regular" /> <span>{t('sign_in')}</span>
      </button>
      <Modal open={open} onClose={close} label={t('sign_in')} size="split">
        <AuthPanel onClose={close} />
      </Modal>
    </>
  );
}
