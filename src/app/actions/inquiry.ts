'use server';

const FIELDS = ['package', 'name', 'phone', 'email', 'travelDate', 'flexibleMonth', 'travellers', 'estimatedTotal', 'message'] as const;
const REQUIRED = ['package', 'name', 'phone', 'email'] as const;
const MAX_LENGTH = 2000;

export type InquiryResult = { ok: true } | { ok: false; reason: 'invalid' | 'unavailable' };

/** Validates a holiday inquiry and forwards it to INQUIRY_WEBHOOK_URL. */
export async function submitInquiry(formData: FormData): Promise<InquiryResult> {
  const inquiry = Object.fromEntries(
    FIELDS.map((field) => {
      const value = formData.get(field);
      return [field, typeof value === 'string' ? value.trim().slice(0, MAX_LENGTH) : ''];
    }),
  ) as Record<(typeof FIELDS)[number], string>;

  const complete = REQUIRED.every((field) => inquiry[field] !== '');
  if (!complete || !/^\S+@\S+\.\S+$/.test(inquiry.email)) return { ok: false, reason: 'invalid' };

  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === 'development') {
      console.info('[inquiry] INQUIRY_WEBHOOK_URL is not set, logging only:', inquiry);
      return { ok: true };
    }
    console.error('[inquiry] INQUIRY_WEBHOOK_URL is not set, so the inquiry was not delivered.');
    return { ok: false, reason: 'unavailable' };
  }

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...inquiry, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return { ok: true };
    console.error(`[inquiry] Webhook responded with ${response.status}.`);
  } catch (error) {
    console.error('[inquiry] Webhook request failed:', error);
  }
  return { ok: false, reason: 'unavailable' };
}
