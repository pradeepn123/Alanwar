'use client';

import { useLanguage } from '@/hooks/use-preferences';
import { useTrip } from '@/hooks/use-trip';
import { describeTravellers } from '@/lib/travellers';
import { PopoverField } from './PopoverField';
import { TravellerSteppers } from './TravellerSteppers';

export function TravellersField() {
  const { language, t } = useLanguage();
  const { trip } = useTrip();

  return (
    <PopoverField label={t('f_travellers')} value={describeTravellers(trip, language)} icon="user-group">
      {(close) => (
        <div className="travellers-panel">
          <TravellerSteppers />
          <button type="button" className="btn btn-primary btn-sm btn-block" onClick={close}>{t('done')}</button>
        </div>
      )}
    </PopoverField>
  );
}
