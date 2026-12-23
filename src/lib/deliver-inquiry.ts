import { site } from '@/data/site';

type Inquiry = Record<string, string>;

/** Email lines, in order. Empty fields are left out. */
const LABELS: [field: string, label: string][] = [
  ['reference', 'Reference'],
  ['package', 'Package'],
  ['name', 'Name'],
  ['phone', 'Phone / WhatsApp'],
  ['email', 'Email'],
  ['travelDate', 'Travel date'],
  ['flexibleMonth', 'Flexible in'],
  ['travellers', 'Travellers'],
  ['estimatedTotal', 'Estimated total'],
  ['message', 'Message'],
];

async function post(channel: string, url: string, body: unknown, headers: Record<string, string> = {}) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return true;
    console.error(`[inquiry] ${channel} responded with ${response.status}: ${(await response.text()).slice(0, 300)}`);
  } catch (error) {
    console.error(`[inquiry] ${channel} request failed:`, error);
  }
  return false;
}

/** Emails the inquiry to the agency through resend.com. Replying to it writes to the visitor. */
function sendEmail(inquiry: Inquiry, apiKey: string) {
  const email = {
    from: process.env.INQUIRY_EMAIL_FROM || 'Alanwar Website <onboarding@resend.dev>',
    to: [process.env.INQUIRY_EMAIL_TO || site.email],
    reply_to: inquiry.email,
    subject: `New inquiry ${inquiry.reference}: ${inquiry.package}`.replace(/\s+/g, ' ').slice(0, 200),
    text: LABELS.filter(([field]) => inquiry[field]).map(([field, label]) => `${label}: ${inquiry[field]}`).join('\n'),
  };
  return post('Email service', 'https://api.resend.com/emails', email, { Authorization: `Bearer ${apiKey}` });
}

/** Sends the inquiry by email, webhook or both. True once at least one has accepted it. */
export async function deliverInquiry(inquiry: Inquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const webhook = process.env.INQUIRY_WEBHOOK_URL;

  if (!apiKey && !webhook) {
    if (process.env.NODE_ENV === 'development') {
      console.info('[inquiry] No delivery is set up, logging only:', inquiry);
      return true;
    }
    console.error('[inquiry] Neither RESEND_API_KEY nor INQUIRY_WEBHOOK_URL is set, so the inquiry was not delivered.');
    return false;
  }

  const results = await Promise.all([
    apiKey ? sendEmail(inquiry, apiKey) : false,
    webhook ? post('Webhook', webhook, { ...inquiry, submittedAt: new Date().toISOString() }) : false,
  ]);
  return results.includes(true);
}
