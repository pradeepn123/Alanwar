'use client';

import { useState } from 'react';
import { TravellerSteppers } from '@/components/search/TravellerSteppers';
import { DatePicker } from '@/components/ui/DatePicker';
import { useAccount, useLanguage } from '@/hooks/use-preferences';
import { useTrip } from '@/hooks/use-trip';
import { formatMonth } from '@/lib/dates';
import { describeTravellers } from '@/lib/travellers';
import { InquiryForm } from './InquiryForm';

export function CustomTripForm({ packageName }: { packageName: string }) {
  const { language, t } = useLanguage();
  const { trip } = useTrip();
  const { account } = useAccount();
  const [travelDate, setTravelDate] = useState('');
  return (
    <>
      <h3>{t('plan_title')}</h3>
      <p className="modal-sub">{t('plan_sub')}</p>
      <InquiryForm packageName={packageName} submitLabel={t('request_quote')} successTitle="Shukran! Request received">
        <div>
          <label htmlFor="inqPackage">{t('f_package')}</label>
          <input className="input" id="inqPackage" value={packageName} readOnly />
        </div>
        <div className="form-row">
          <div>
            <label htmlFor="inqName">{t('f_name')}</label>
            <input className="input" id="inqName" name="name" defaultValue={account?.name} placeholder="Your full name" autoComplete="name" required data-autofocus />
          </div>
          <div>
            <label htmlFor="inqPhone">{t('f_phone')}</label>
            <input className="input" id="inqPhone" name="phone" type="tel" placeholder="+968" autoComplete="tel" required />
          </div>
        </div>
        <div>
          <label htmlFor="inqEmail">{t('f_email')}</label>
          <input className="input" id="inqEmail" name="email" type="email" defaultValue={account?.email} placeholder="you@example.com" autoComplete="email" required />
        </div>
        <div className="form-row">
          <div>
            <label htmlFor="inqDate">{t('f_date')}</label>
            <DatePicker id="inqDate" name="travelDate" label={t('f_date')} value={travelDate} onChange={setTravelDate} required={!trip.month} initialMonth={trip.month} />
            {trip.month && !travelDate && (
              <>
                <input type="hidden" name="flexibleMonth" value={formatMonth(trip.month)} />
                <p className="field-hint">{t('flexible_in')} {formatMonth(trip.month, language)}</p>
              </>
            )}
          </div>
          <div>
            <span className="form-label">{t('f_travellers')}</span>
            <TravellerSteppers />
            <input type="hidden" name="travellers" value={describeTravellers(trip)} />
          </div>
        </div>
      </InquiryForm>
    </>
  );
}
