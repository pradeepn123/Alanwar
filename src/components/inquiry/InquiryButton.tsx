'use client';

import type { ReactNode } from 'react';
import { CUSTOM_PACKAGE } from '@/data/site';
import { useInquiry } from './InquiryProvider';

type InquiryButtonProps = { className: string; packageName?: string; children: ReactNode };

export function InquiryButton({ className, packageName = CUSTOM_PACKAGE, children }: InquiryButtonProps) {
  const openInquiry = useInquiry();
  return (
    <button type="button" className={`btn ${className}`} onClick={() => openInquiry({ packageName })}>
      {children}
    </button>
  );
}
