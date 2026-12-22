export type Currency = 'OMR' | 'USD';

export const OMR_PER_USD = 0.385;
export const CHILD_RATE = 0.7;

export function formatPrice(usd: number, currency: Currency) {
  return currency === 'OMR'
    ? `OMR ${Math.round(usd * OMR_PER_USD).toLocaleString('en-US')}`
    : `$${Math.round(usd).toLocaleString('en-US')}`;
}

export function tripTotalUsd(priceUsd: number, adults: number, children: number) {
  return priceUsd * adults + Math.round(priceUsd * CHILD_RATE) * children;
}
