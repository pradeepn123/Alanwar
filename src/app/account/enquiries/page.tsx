import type { Metadata } from 'next';
import { MyEnquiries } from '@/components/account/MyEnquiries';

export const metadata: Metadata = { title: 'My Enquiries' };

export default function EnquiriesPage() {
  return <MyEnquiries />;
}
