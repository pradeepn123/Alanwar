'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { InquiryButton } from '@/components/inquiry/InquiryButton';
import { InquiryVoucher } from '@/components/inquiry/InquiryVoucher';
import { Icon } from '@/components/ui/Icon';
import { Modal } from '@/components/ui/Modal';
import { useEnquirySummary } from '@/hooks/use-enquiry-summary';
import { useLanguage } from '@/hooks/use-preferences';
import type { Enquiry } from '@/lib/enquiries';
import { packageHref } from '@/lib/packages';

function EnquiryCard({ enquiry, onView }: { enquiry: Enquiry; onView: () => void }) {
  const { t } = useLanguage();
  const { travelDate, price, travellers, issuedOn } = useEnquirySummary(enquiry);
  const { voucher } = enquiry;
  const { package: pkg } = voucher;

  return (
    <li className="enq-card">
      <div className="enq-top">
        <div><strong className="enq-ref" dir="ltr">{voucher.reference}</strong> <span>{issuedOn}</span></div>
        <span className="enq-status"><Icon name="clock" variant="regular" /> {t('voucher_status')}</span>
      </div>
      <div className="enq-body">
        <Image src={pkg.image} alt="" width={192} height={152} />
        <div>
          <h4><bdi>{pkg.title}</bdi></h4>
          <ul className="enq-meta">
            <li><Icon name="user" variant="regular" /> {voucher.name}</li>
            <li><Icon name="whatsapp" variant="brands" /> <bdi dir="ltr">{voucher.phone}</bdi></li>
            <li><Icon name="calendar" variant="regular" /> {travelDate}</li>
            <li><Icon name="user-group" /> {travellers}</li>
          </ul>
          {voucher.message && <p className="enq-notes" dir="auto">{voucher.message}</p>}
        </div>
      </div>
      <div className="enq-foot">
        <p>{price.label}: <strong>{price.value}</strong></p>
        <div className="acct-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={onView}><Icon name="ticket" /> {t('acct_view_voucher')}</button>
          {pkg.slug && <Link href={packageHref(pkg.slug)} className="btn btn-primary btn-sm">{t('acct_pkg_details')} <Icon name="arrow-right" /></Link>}
        </div>
      </div>
    </li>
  );
}

export function EnquiryList({ enquiries }: { enquiries: Enquiry[] }) {
  const { t } = useLanguage();
  const [viewing, setViewing] = useState<Enquiry | null>(null);

  if (enquiries.length === 0) {
    return (
      <div className="enq-empty">
        <Icon name="ticket" />
        <h4>{t('acct_empty_title')}</h4>
        <p>{t('acct_empty_sub')}</p>
        <InquiryButton className="btn-primary btn-sm">{t('send_inquiry')}</InquiryButton>
      </div>
    );
  }

  return (
    <>
      <ul className="enq-list">
        {enquiries.map((enquiry) => <EnquiryCard key={enquiry.voucher.reference} enquiry={enquiry} onView={() => setViewing(enquiry)} />)}
      </ul>
      <Modal open={viewing !== null} onClose={() => setViewing(null)} label={t('voucher_title')}>
        {viewing && <InquiryVoucher enquiry={viewing} />}
      </Modal>
    </>
  );
}
