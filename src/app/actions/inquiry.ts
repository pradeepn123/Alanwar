'use server';

import { checkCaptcha, markCaptchaUsed } from '@/lib/captcha';
import { deliverInquiry } from '@/lib/deliver-inquiry';
import { createReference, voucherPackage, type Voucher } from '@/lib/voucher';

const FIELDS = ['package', 'name', 'phone', 'email', 'travelDate', 'flexibleMonth', 'travellers', 'estimatedTotal', 'message'] as const;
const REQUIRED = ['package', 'name', 'phone', 'email'] as const;
const MAX_LENGTH = 2000;

export type InquiryResult = { ok: true; voucher: Voucher } | { ok: false; reason: 'invalid' | 'captcha' | 'unavailable' };

/** Validates a holiday inquiry and its captcha, then sends it to the agency. */
export async function submitInquiry(formData: FormData): Promise<InquiryResult> {
  const inquiry = Object.fromEntries(
    FIELDS.map((field) => {
      const value = formData.get(field);
      return [field, typeof value === 'string' ? value.trim().slice(0, MAX_LENGTH) : ''];
    }),
  ) as Record<(typeof FIELDS)[number], string>;

  const complete = REQUIRED.every((field) => inquiry[field] !== '');
  if (!complete || !/^\S+@\S+\.\S+$/.test(inquiry.email)) return { ok: false, reason: 'invalid' };

  const token = String(formData.get('captchaToken') ?? '').slice(0, 200);
  const answer = String(formData.get('captcha') ?? '').slice(0, 20);
  if (checkCaptcha(token, answer) !== 'valid') return { ok: false, reason: 'captcha' };
  markCaptchaUsed(token, true);

  const reference = createReference();
  if (!(await deliverInquiry({ reference, ...inquiry }))) {
    markCaptchaUsed(token, false);
    return { ok: false, reason: 'unavailable' };
  }
  const { name, phone, email, travelDate, message } = inquiry;
  return { ok: true, voucher: { reference, package: voucherPackage(inquiry.package), name, phone, email, travelDate, message } };
}
