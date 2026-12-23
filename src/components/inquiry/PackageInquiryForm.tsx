'use client';

import { useState } from 'react';
import { useAccount } from '@/hooks/use-account';
import { useCurrency } from '@/hooks/use-preferences';
import { formatPrice } from '@/lib/currency';
import type { Trip } from '@/hooks/use-trip';
import { formatDate, formatMonth } from '@/lib/dates';
import { describeTravellers } from '@/lib/travellers';
import { InquiryForm } from './InquiryForm';

export type TripSelection = Trip & { travelDate: string; totalUsd: number };

const DIAL_CODES = ['+968', '+971', '+974', '+965', '+91'];

/** Splits a saved number for the form. A number from a country not listed is left for the visitor to type. */
function splitPhone(saved = '') {
  const code = DIAL_CODES.find((dial) => saved.startsWith(dial));
  if (code) return { code, number: saved.slice(code.length).trim() };
  return { code: DIAL_CODES[0], number: saved.startsWith('+') ? '' : saved };
}

export function PackageInquiryForm({ packageName, trip }: { packageName: string; trip: TripSelection }) {
  const { currency } = useCurrency();
  const { account } = useAccount();
  const [first = '', ...rest] = account?.name.split(' ') ?? [];
  const [name, setName] = useState({ title: 'Mr', first, last: rest.join(' ') });
  const [phone, setPhone] = useState(() => splitPhone(account?.phone));
  const travellers = describeTravellers(trip);
  const flexibleMonth = trip.month && !trip.travelDate ? formatMonth(trip.month) : '';
  const total = formatPrice(trip.totalUsd, currency);

  return (
    <>
      <h3>Send inquiry</h3>
      <div className="modal-summary">
        <strong>{packageName}</strong>
        <span>
          {trip.travelDate ? formatDate(trip.travelDate) : flexibleMonth ? `Flexible in ${flexibleMonth}` : 'Travel date not selected'} • {travellers} • Total {total}
        </span>
      </div>
      <InquiryForm packageName={packageName} submitLabel="Submit inquiry" trip={{ travellers: { en: travellers, ar: describeTravellers(trip, 'ar') }, month: trip.month, totalUsd: trip.totalUsd }}>
        <input type="hidden" name="travelDate" value={trip.travelDate} />
        <input type="hidden" name="flexibleMonth" value={flexibleMonth} />
        <input type="hidden" name="travellers" value={travellers} />
        <input type="hidden" name="estimatedTotal" value={total} />
        <input type="hidden" name="name" value={`${name.title} ${name.first} ${name.last}`} />
        <input type="hidden" name="phone" value={`${phone.code} ${phone.number}`} />
        <div className="form-row-3">
          <div>
            <label htmlFor="inqTitle">Title</label>
            <select className="input" id="inqTitle" value={name.title} onChange={(e) => setName({ ...name, title: e.target.value })}>
              <option>Mr</option>
              <option>Ms</option>
              <option>Mrs</option>
            </select>
          </div>
          <div>
            <label htmlFor="inqFirst">First name</label>
            <input className="input" id="inqFirst" placeholder="First name" autoComplete="given-name" required data-autofocus value={name.first} onChange={(e) => setName({ ...name, first: e.target.value })} />
          </div>
          <div>
            <label htmlFor="inqLast">Last name</label>
            <input className="input" id="inqLast" placeholder="Last name" autoComplete="family-name" required value={name.last} onChange={(e) => setName({ ...name, last: e.target.value })} />
          </div>
        </div>
        <div>
          <label htmlFor="inqEmail">Email</label>
          <input className="input" id="inqEmail" name="email" type="email" defaultValue={account?.email} placeholder="you@example.com" autoComplete="email" required />
        </div>
        <div className="form-row-phone">
          <div>
            <label htmlFor="inqCode">Code</label>
            <select className="input" id="inqCode" value={phone.code} onChange={(e) => setPhone({ ...phone, code: e.target.value })}>
              {DIAL_CODES.map((code) => <option key={code}>{code}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="inqPhone">Mobile number</label>
            <input className="input" id="inqPhone" type="tel" placeholder="Mobile number" autoComplete="tel-national" required value={phone.number} onChange={(e) => setPhone({ ...phone, number: e.target.value })} />
          </div>
        </div>
        <div>
          <label htmlFor="inqMessage">Message</label>
          <textarea className="input" id="inqMessage" name="message" rows={3} placeholder="Any specific requirements..." />
        </div>
      </InquiryForm>
    </>
  );
}
