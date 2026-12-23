'use client';

import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { useLanguage } from '@/hooks/use-preferences';

/** Input type for the password fields, and the button that switches it. */
export function usePasswordReveal() {
  const { t } = useLanguage();
  const [shown, setShown] = useState(false);
  const reveal = (
    <button type="button" className="auth-reveal" aria-label={t(shown ? 'auth_hide' : 'auth_show')} onClick={() => setShown(!shown)}>
      <Icon name={shown ? 'eye-slash' : 'eye'} variant="regular" />
    </button>
  );
  return { type: shown ? 'text' : 'password', reveal, hide: () => setShown(false) };
}
