'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { InquiryButton } from '@/components/inquiry/InquiryButton';
import { Icon } from '@/components/ui/Icon';
import { useAccount, useEnquiries } from '@/hooks/use-account';
import { useLanguage } from '@/hooks/use-preferences';
import { formatFullDate, formatMonth } from '@/lib/dates';
import { EnquiryList } from './EnquiryList';

function Stat({ icon, value, label }: { icon: string; value: ReactNode; label: string }) {
  return (
    <div className="acct-stat">
      <Icon name={icon} />
      <div><dt>{label}</dt><dd>{value}</dd></div>
    </div>
  );
}

function Detail({ icon, variant, label, children }: { icon: string; variant?: 'solid' | 'regular' | 'brands'; label: string; children: ReactNode }) {
  return (
    <div className="acct-detail">
      <dt><Icon name={icon} variant={variant} /> {label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function ProfileOverview() {
  const { account } = useAccount();
  const enquiries = useEnquiries();
  const { language, t } = useLanguage();
  if (!account) return null;

  return (
    <>
      <div className="policy-doc-header acct-header">
        <div>
          <span className="eyebrow">{t('acct_profile_tag')}</span>
          <h2>{t('acct_overview')}</h2>
        </div>
        <div className="acct-actions">
          <Link href="/account/edit" scroll={false} className="btn btn-outline btn-sm"><Icon name="pen" /> {t('acct_edit')}</Link>
          <InquiryButton className="btn-primary btn-sm"><Icon name="plus" /> {t('acct_new_enquiry')}</InquiryButton>
        </div>
      </div>

      <dl className="acct-stats">
        <Stat icon="ticket" value={enquiries.length} label={t('acct_stat_sent')} />
        <Stat icon="paper-plane" value={enquiries[0] ? formatFullDate(enquiries[0].issuedOn, language) : '—'} label={t('acct_stat_last')} />
        <Stat icon="calendar-check" value={formatMonth(account.joinedOn.slice(0, 7), language)} label={t('acct_stat_joined')} />
      </dl>

      <dl className="acct-details">
        <Detail icon="user" variant="regular" label={t('f_name')}>{account.name}</Detail>
        <Detail icon="envelope" variant="regular" label={t('voucher_email')}>{account.email}</Detail>
        <Detail icon="whatsapp" variant="brands" label={t('voucher_phone')}><bdi dir="ltr">{account.phone}</bdi></Detail>
        <Detail icon="location-dot" label={t('acct_location')}>{account.location || t('acct_not_added')}</Detail>
      </dl>

      <div className="acct-subhead">
        <div>
          <h3>{t('acct_recent')}</h3>
          <p>{t('acct_recent_sub')}</p>
        </div>
        {enquiries.length > 0 && (
          <Link href="/account/enquiries" scroll={false} className="text-link">{t('acct_view_all')} <Icon name="arrow-right" /></Link>
        )}
      </div>
      <EnquiryList enquiries={enquiries.slice(0, 2)} />
    </>
  );
}
