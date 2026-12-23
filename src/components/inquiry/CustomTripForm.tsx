'use client';

import { useState } from 'react';
import { DatePicker } from '@/components/ui/DatePicker';
import { useLanguage, type Language } from '@/hooks/use-preferences';
import { useAccount } from '@/hooks/use-account';
import { useTrip } from '@/hooks/use-trip';
import { formatMonth } from '@/lib/dates';
import { countTravellers, describeTravellers, MAX_TRAVELLERS } from '@/lib/travellers';
import { InquiryForm } from './InquiryForm';

export function CustomTripForm({ packageName }: { packageName: string }) {
  const { language, t } = useLanguage();
  const { trip } = useTrip();
  const { account } = useAccount();
  const [accountFirst = '', ...accountRest] = account?.name.split(' ') ?? [];
  const [name, setName] = useState({ first: accountFirst, last: accountRest.join(' ') });
  const [travelDate, setTravelDate] = useState('');

  const tripTotal = trip.adults + trip.children;
  const [chosenTotal, setChosenTotal] = useState<number | null>(null);
  const total = chosenTotal ?? tripTotal;
  // Keep the adult/child split from the search panel unless the visitor picks another number.
  const travellersIn = (lang: Language) => (total === tripTotal ? describeTravellers(trip, lang) : countTravellers(total, lang));

  return (
    <>
      <h3>{t('inquiry_title')}</h3>
      <p className="modal-sub">{t('plan_sub')}</p>
      <InquiryForm packageName={packageName} submitLabel={t('inquiry_submit')} trip={{ travellers: { en: travellersIn('en'), ar: travellersIn('ar') }, month: trip.month }}>
        <input type="hidden" name="name" value={`${name.first} ${name.last}`} />
        <input type="hidden" name="travellers" value={travellersIn('en')} />
        <div>
          <label htmlFor="inqPackage">{t('f_package')}</label>
          <input className="input" id="inqPackage" value={packageName} readOnly />
        </div>
        <div className="form-row">
          <div>
            <label htmlFor="inqFirst">{t('f_first_name')}</label>
            <input className="input" id="inqFirst" placeholder={t('f_first_name')} autoComplete="given-name" required data-autofocus value={name.first} onChange={(e) => setName({ ...name, first: e.target.value })} />
          </div>
          <div>
            <label htmlFor="inqLast">{t('f_last_name')}</label>
            <input className="input" id="inqLast" placeholder={t('f_last_name')} autoComplete="family-name" required value={name.last} onChange={(e) => setName({ ...name, last: e.target.value })} />
          </div>
        </div>
        <div className="form-row">
          <div>
            <label htmlFor="inqEmail">{t('f_email')}</label>
            <input className="input" id="inqEmail" name="email" type="email" defaultValue={account?.email} placeholder="you@example.com" autoComplete="email" required />
          </div>
          <div>
            <label htmlFor="inqPhone">{t('f_phone')}</label>
            <input className="input" id="inqPhone" name="phone" type="tel" defaultValue={account?.phone} placeholder="+968" autoComplete="tel" required />
          </div>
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
            <label htmlFor="inqTravellers">{t('f_travellers')}</label>
            <select className="input" id="inqTravellers" value={total} onChange={(e) => setChosenTotal(Number(e.target.value))}>
              {Array.from({ length: MAX_TRAVELLERS }, (_, i) => (
                <option key={i} value={i + 1}>{countTravellers(i + 1, language)}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="inqMessage">{t('f_description')}</label>
          <textarea className="input" id="inqMessage" name="message" rows={4} placeholder={t('f_description_ph')} />
        </div>
      </InquiryForm>
    </>
  );
}
