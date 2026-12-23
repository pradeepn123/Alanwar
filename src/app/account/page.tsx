import type { Metadata } from 'next';
import { ProfileOverview } from '@/components/account/ProfileOverview';

export const metadata: Metadata = { title: 'My Account' };

export default function AccountPage() {
  return <ProfileOverview />;
}
