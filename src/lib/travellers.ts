import type { Language } from '@/hooks/use-preferences';

export type Travellers = { adults: number; children: number };

export const TRAVELLER_LIMITS = { adults: { min: 1, max: 20 }, children: { min: 0, max: 10 } };

function arabicCount(n: number, [one, two, few, many]: [string, string, string, string]) {
  if (n === 1) return one;
  if (n === 2) return two;
  return `${n} ${n <= 10 ? few : many}`;
}

export function describeTravellers({ adults, children }: Travellers, language: Language = 'en') {
  if (language === 'ar') {
    const parts = [arabicCount(adults, ['بالغ واحد', 'بالغان', 'بالغين', 'بالغًا'])];
    if (children) parts.push(arabicCount(children, ['طفل واحد', 'طفلان', 'أطفال', 'طفلًا']));
    return parts.join('، ');
  }
  const parts = [`${adults} ${adults === 1 ? 'Adult' : 'Adults'}`];
  if (children) parts.push(`${children} ${children === 1 ? 'Child' : 'Children'}`);
  return parts.join(', ');
}
