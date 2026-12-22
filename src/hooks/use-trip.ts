'use client';

import { useSyncExternalStore } from 'react';
import { upcomingMonths } from '@/lib/dates';
import { createPersistentStore } from '@/lib/persistent-store';
import { TRAVELLER_LIMITS, type Travellers } from '@/lib/travellers';

/** What the visitor told the search panel. `month` is YYYY-MM, or null for flexible dates. */
export type Trip = Travellers & { month: string | null };

const DEFAULT_TRIP: Trip = { month: null, adults: 2, children: 0 };

const inRange = (value: unknown, { min, max }: { min: number; max: number }) =>
  Number.isInteger(value) && (value as number) >= min && (value as number) <= max;

function isTrip(value: unknown): value is Trip {
  if (typeof value !== 'object' || value === null) return false;
  const { month, adults, children } = value as Record<string, unknown>;
  return (
    (month === null || (typeof month === 'string' && /^\d{4}-\d{2}$/.test(month))) &&
    inRange(adults, TRAVELLER_LIMITS.adults) &&
    inRange(children, TRAVELLER_LIMITS.children)
  );
}

const tripStore = createPersistentStore<Trip>('alanwar.trip', DEFAULT_TRIP, isTrip);

/** Month and travellers, shared by the search panel, package pages and inquiry forms. */
export function useTrip() {
  const stored = useSyncExternalStore(tripStore.subscribe, tripStore.get, tripStore.getServer);
  // A month saved on an earlier visit may have passed.
  const month = stored.month && upcomingMonths().includes(stored.month) ? stored.month : null;
  const trip: Trip = { ...stored, month };
  return { trip, updateTrip: (changes: Partial<Trip>) => tripStore.set({ ...trip, ...changes }) };
}
