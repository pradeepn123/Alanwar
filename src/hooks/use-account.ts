'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { accountsStore, sessionStore, type Account } from '@/lib/accounts';
import { enquiriesStore } from '@/lib/enquiries';

const noSubscription = () => () => {};

/** `ready` is false until the browser's saved session has been read. */
export function useAccount() {
  const accounts = useSyncExternalStore(accountsStore.subscribe, accountsStore.get, accountsStore.getServer);
  const session = useSyncExternalStore(sessionStore.subscribe, sessionStore.get, sessionStore.getServer);
  const ready = useSyncExternalStore(noSubscription, () => true, () => false);
  const account: Account | null = accounts.find(({ id }) => id === session) ?? null;
  return { account, ready };
}

/** The signed-in visitor's inquiries, newest first. */
export function useEnquiries() {
  const { account } = useAccount();
  const all = useSyncExternalStore(enquiriesStore.subscribe, enquiriesStore.get, enquiriesStore.getServer);
  const id = account?.id;
  return useMemo(() => (id ? all.filter(({ owner }) => owner === id) : []), [all, id]);
}
