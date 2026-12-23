'use client';

import { Modal } from '@/components/ui/Modal';
import { useLanguage } from '@/hooks/use-preferences';
import { AuthPanel } from './AuthPanel';

export function AuthDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  return (
    <Modal open={open} onClose={onClose} label={t('sign_in')} size="split">
      <AuthPanel onClose={onClose} />
    </Modal>
  );
}
