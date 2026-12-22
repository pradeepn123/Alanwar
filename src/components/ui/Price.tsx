'use client';

import { useCurrency } from '@/hooks/use-preferences';
import { formatPrice } from '@/lib/currency';

export function Price({ usd }: { usd: number }) {
  return formatPrice(usd, useCurrency().currency);
}
