'use client';

import { useState } from 'react';
import { useInquiry } from '@/components/inquiry/InquiryProvider';
import { TravellerSteppers } from '@/components/search/TravellerSteppers';
import { DatePicker } from '@/components/ui/DatePicker';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { useLanguage } from '@/hooks/use-preferences';
import { useTrip } from '@/hooks/use-trip';
import { tripTotalUsd } from '@/lib/currency';
import { formatMonth } from '@/lib/dates';

export function BookingCard({ title, priceUsd, nights }: { title: string; priceUsd: number; nights: number }) {
  const { language, t } = useLanguage();
  const { trip } = useTrip();
  const { month, adults, children } = trip;
  const [travelDate, setTravelDate] = useState('');
  const openInquiry = useInquiry();
  const totalUsd = tripTotalUsd(priceUsd, adults, children);
  const inquire = () => openInquiry({ packageName: title, trip: { travelDate, month, adults, children, totalUsd } });

  return (
    <>
      <aside className="booking-aside" id="booking">
        <div className="booking-card">
          <div className="booking-top">
            <small>Starting from</small>
            <div className="from"><strong><Price usd={priceUsd} /></strong><span>/ person</span></div>
            <h3>{title}</h3>
          </div>
          <div className="booking-body">
            <div>
              <span className="field-label">Travellers</span>
              <TravellerSteppers />
            </div>
            <div>
              <label className="field-label" htmlFor="travelDate">Date of travel</label>
              <DatePicker id="travelDate" label="Date of travel" value={travelDate} onChange={setTravelDate} nights={nights} initialMonth={month} />
              {month && !travelDate && <p className="field-hint">{t('flexible_in')} {formatMonth(month, language)}</p>}
            </div>
            <div className="total-row"><span>Total amount</span><strong><Price usd={totalUsd} /></strong></div>
            <button type="button" className="btn btn-primary btn-lg btn-block" onClick={inquire}>Send inquiry</button>
            <WhatsAppButton className="btn-wa btn-lg btn-block" />
          </div>
          <ul className="booking-perks">
            <li><Icon name="rotate-left" /> Free cancellation up to 14 days before departure</li>
            <li><Icon name="clock" variant="regular" /> Our Muscat team replies within 2 hours</li>
            <li><Icon name="passport" /> Visa assistance available</li>
          </ul>
        </div>
      </aside>
      <div className="mobile-book">
        <div><small>Total</small><strong><Price usd={totalUsd} /></strong></div>
        <button type="button" className="btn btn-primary" onClick={inquire}>Send inquiry</button>
      </div>
    </>
  );
}
