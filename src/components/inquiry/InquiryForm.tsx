'use client';

import { useState, useTransition, type FormEvent, type ReactNode } from 'react';
import { submitInquiry } from '@/app/actions/inquiry';
import { whatsappUrl } from '@/data/site';
import { useAccount } from '@/hooks/use-account';
import { todayIso } from '@/lib/dates';
import { saveEnquiry, type Enquiry, type EnquiryTrip } from '@/lib/enquiries';
import { Captcha } from './Captcha';
import { InquirySuccess } from './InquirySuccess';

type InquiryFormProps = { packageName: string; submitLabel: string; trip: EnquiryTrip; children: ReactNode };

/** Submission, error and success handling shared by both inquiry forms. */
export function InquiryForm({ packageName, submitLabel, trip, children }: InquiryFormProps) {
  const [status, setStatus] = useState<'idle' | 'invalid' | 'unavailable'>('idle');
  const { account } = useAccount();
  const [sent, setSent] = useState<Enquiry | null>(null);
  const [captchaReady, setCaptchaReady] = useState(false);
  // Counts captchas the server turned down; each one puts a fresh captcha in the form.
  const [captchaRejections, setCaptchaRejections] = useState(0);
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      try {
        const result = await submitInquiry(formData);
        if (result.ok) {
          const enquiry = { voucher: result.voucher, trip, issuedOn: todayIso(), owner: account?.id ?? null };
          saveEnquiry(enquiry);
          setSent(enquiry);
        } else if (result.reason === 'captcha') {
          setStatus('idle');
          setCaptchaReady(false);
          setCaptchaRejections((count) => count + 1);
        } else {
          setStatus(result.reason);
        }
      } catch {
        setStatus('unavailable');
      }
    });
  }

  if (sent) return <InquirySuccess enquiry={sent} />;

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input type="hidden" name="package" value={packageName} />
      {children}
      <Captcha key={captchaRejections} expired={captchaRejections > 0} onReadyChange={setCaptchaReady} />
      {status === 'invalid' && (
        <p className="form-error" role="alert">Please check your name, phone number and email, then try again.</p>
      )}
      {status === 'unavailable' && (
        <p className="form-error" role="alert">
          We couldn&apos;t send your request.{' '}
          <a href={whatsappUrl(`Hello, I would like a quote for: ${packageName}`)} target="_blank" rel="noopener">
            Message us on WhatsApp
          </a>{' '}
          instead.
        </p>
      )}
      <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={pending || !captchaReady}>
        {pending ? 'Sending…' : submitLabel}
      </button>
    </form>
  );
}
