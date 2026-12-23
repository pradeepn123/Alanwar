import type { Metadata } from 'next';
import { AccountCrumb } from '@/components/account/AccountCrumb';
import { AccountGate } from '@/components/account/AccountGate';
import { PageBanner } from '@/components/ui/PageBanner';
import { T } from '@/components/ui/T';

export const metadata: Metadata = { robots: { index: false } };

export default function AccountLayout({ children }: LayoutProps<'/account'>) {
  return (
    <main>
      <PageBanner image="/images/banner/muttrah.jpg" crumbs={[{ label: <AccountCrumb /> }]} title={<T k="acct_title" />} text={<T k="acct_sub" />} />
      <div className="policy-page">
        <AccountGate>{children}</AccountGate>
      </div>
    </main>
  );
}
