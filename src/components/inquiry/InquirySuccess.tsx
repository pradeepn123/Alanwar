'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { useLanguage } from '@/hooks/use-preferences';
import type { Enquiry } from '@/lib/enquiries';
import { InquiryVoucher } from './InquiryVoucher';

/** How long the thank-you message stands alone before the voucher appears under it. */
const VOUCHER_DELAY_MS = 2500;

export function InquirySuccess({ enquiry }: { enquiry: Enquiry }) {
  const { t } = useLanguage();
  const [showVoucher, setShowVoucher] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // The submit button is gone, so move focus here. This also scrolls the popup back to the top.
    heading.current?.focus();
    heading.current?.closest('.modal-card')?.scrollTo({ top: 0 });
    const timer = setTimeout(() => setShowVoucher(true), VOUCHER_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="modal-success">
      <Icon name="circle-check" />
      <h4 ref={heading} tabIndex={-1}>{t('inquiry_received')}</h4>
      <p>{t('inquiry_received_sub')}</p>
      <div role="status">
        {!showVoucher && (
          <span className="voucher-loading"><Icon name="spinner" className="fa-spin" /> {t('voucher_loading')}</span>
        )}
        {showVoucher && <span className="sr-only">{t('voucher_title')}: {enquiry.voucher.reference}</span>}
      </div>
      {showVoucher && <InquiryVoucher enquiry={enquiry} />}
    </div>
  );
}
