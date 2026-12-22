'use client';

import { Stepper } from '@/components/ui/Stepper';
import { useLanguage } from '@/hooks/use-preferences';
import { useTrip } from '@/hooks/use-trip';
import { TRAVELLER_LIMITS } from '@/lib/travellers';

export function TravellerSteppers() {
  const { trip, updateTrip } = useTrip();
  const { t } = useLanguage();
  return (
    <>
      <Stepper label={t('adults')} hint={t('adults_age')} value={trip.adults} {...TRAVELLER_LIMITS.adults} onChange={(adults) => updateTrip({ adults })} />
      <Stepper label={t('children')} hint={t('children_age')} value={trip.children} {...TRAVELLER_LIMITS.children} onChange={(children) => updateTrip({ children })} />
    </>
  );
}
