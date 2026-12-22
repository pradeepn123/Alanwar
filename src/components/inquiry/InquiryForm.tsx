'use client';

import { useState, useTransition, type FormEvent, type ReactNode } from 'react';
import { submitInquiry } from '@/app/actions/inquiry';
import { Icon } from '@/components/ui/Icon';
import { whatsappUrl } from '@/data/site';

type InquiryFormProps = { packageName: string; submitLabel: string; successTitle: string; children: ReactNode };

/** Submission, error and success handling shared by both inquiry forms. */
export function InquiryForm({ packageName, submitLabel, successTitle, children }: InquiryFormProps) {
  const [status, setStatus] = useState<'idle' | 'sent' | 'invalid' | 'unavailable'>('idle');
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      try {
        const result = await submitInquiry(formData);
        setStatus(result.ok ? 'sent' : result.reason);
      } catch {
        setStatus('unavailable');
      }
    });
  }

  if (status === 'sent') {
    return (
      <div className="modal-success" role="status">
        <Icon name="circle-check" />
        <h4>{successTitle}</h4>
        <p>Our Muscat travel specialist will send your tailored itinerary shortly.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input type="hidden" name="package" value={packageName} />
      {children}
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
      <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={pending}>
        {pending ? 'Sending…' : submitLabel}
      </button>
    </form>
  );
}
