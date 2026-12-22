'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { Modal } from '@/components/ui/Modal';
import { useLanguage } from '@/hooks/use-preferences';
import { CustomTripForm } from './CustomTripForm';
import { PackageInquiryForm, type TripSelection } from './PackageInquiryForm';

/** `trip` is set when the visitor comes from a package page with travellers already chosen. */
type InquiryRequest = { packageName: string; trip?: TripSelection };

const InquiryContext = createContext<((request: InquiryRequest) => void) | null>(null);

export function useInquiry() {
  const openInquiry = useContext(InquiryContext);
  if (!openInquiry) throw new Error('useInquiry must be used inside <InquiryProvider>');
  return openInquiry;
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<InquiryRequest | null>(null);
  const close = useCallback(() => setRequest(null), []);
  const { t } = useLanguage();

  return (
    <InquiryContext value={setRequest}>
      {children}
      <Modal open={request !== null} onClose={close} label={t('inquiry_tag')}>
        <span className="eyebrow">{t('inquiry_tag')}</span>
        {request?.trip ? (
          <PackageInquiryForm packageName={request.packageName} trip={request.trip} />
        ) : (
          request && <CustomTripForm packageName={request.packageName} />
        )}
      </Modal>
    </InquiryContext>
  );
}
