'use client';

import Form from 'next/form';
import { useState } from 'react';
import { DestinationSearch } from '@/components/search/DestinationSearch';
import { MonthField } from '@/components/search/MonthField';
import { TravellersField } from '@/components/search/TravellersField';
import { Icon } from '@/components/ui/Icon';
import { useLanguage } from '@/hooks/use-preferences';
import { resolveQuery } from '@/lib/destinations';

/** Only the destination goes in the URL. Month and travellers are kept by `useTrip`. */
export function HeroSearch() {
  const { t } = useLanguage();
  const [destination, setDestination] = useState('');

  return (
    <Form className="hero-search hero-anim" action="/packages" role="search">
      <div className="hs-field">
        <Icon name="location-dot" />
        <div>
          <label htmlFor="heroDestination">{t('where')}</label>
          <DestinationSearch id="heroDestination" value={destination} onChange={setDestination} placeholder={t('search_placeholder')} />
          <input type="hidden" name="q" value={resolveQuery(destination)} />
        </div>
      </div>
      <MonthField />
      <TravellersField />
      <button type="submit" className="btn btn-gold hs-submit"><Icon name="magnifying-glass" /> {t('search')}</button>
    </Form>
  );
}
