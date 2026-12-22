'use client';

import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';

export function ShareButton({ title }: { title: string }) {
  const [shared, setShared] = useState(false);

  async function share() {
    try {
      if (navigator.share) await navigator.share({ title, url: location.href });
      else await navigator.clipboard.writeText(location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1600);
    } catch {
      // The visitor dismissed the share sheet.
    }
  }

  return (
    <button type="button" className="icon-btn" aria-label={shared ? 'Link shared' : 'Share package'} onClick={share}>
      <Icon name={shared ? 'check' : 'share-nodes'} />
    </button>
  );
}
