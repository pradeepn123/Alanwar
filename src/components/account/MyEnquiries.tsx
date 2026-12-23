'use client';

import { InquiryButton } from '@/components/inquiry/InquiryButton';
import { Icon } from '@/components/ui/Icon';
import { useEnquiries } from '@/hooks/use-account';
import { useLanguage } from '@/hooks/use-preferences';
import { EnquiryList } from './EnquiryList';

export function MyEnquiries() {
  const enquiries = useEnquiries();
  const { t } = useLanguage();
  return (
    <>
      <div className="policy-doc-header acct-header">
        <div>
          <span className="eyebrow">{t('acct_history_tag')}</span>
          <h2>{t('acct_sent_title')}</h2>
        </div>
        <InquiryButton className="btn-primary btn-sm"><Icon name="plus" /> {t('acct_new_enquiry')}</InquiryButton>
      </div>
      <EnquiryList enquiries={enquiries} />
    </>
  );
}
