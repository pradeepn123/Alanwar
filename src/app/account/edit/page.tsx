import type { Metadata } from 'next';
import { EditProfileForm } from '@/components/account/EditProfileForm';

export const metadata: Metadata = { title: 'Edit Profile' };

export default function EditProfilePage() {
  return <EditProfileForm />;
}
