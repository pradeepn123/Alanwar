import { randomInt } from 'node:crypto';
import { customPackage } from '@/data/custom-package';
import { packages } from '@/data/packages';
import { longDuration } from './packages';

export type VoucherPackage = {
  /** Missing for custom trips, which have no page. */
  slug?: string;
  title: string;
  image: string;
  location: string;
  duration: string;
  rating: string;
  summary: string;
  mainInclusions: string[];
  /** Missing for custom trips, which are quoted individually. */
  priceUsd?: number;
};

export type Voucher = {
  reference: string;
  package: VoucherPackage;
  name: string;
  phone: string;
  email: string;
  travelDate: string;
  message: string;
};

/** For example AAST-2026-797214. Random, because there is no database to count inquiries in. */
export const createReference = () => `AAST-${new Date().getFullYear()}-${randomInt(100_000, 1_000_000)}`;

export function voucherPackage(title: string): VoucherPackage {
  const pkg = packages.find((candidate) => candidate.title === title);
  if (!pkg) return customPackage;
  return {
    slug: pkg.slug,
    title: pkg.title,
    image: pkg.image,
    location: pkg.location,
    duration: longDuration(pkg),
    rating: `${pkg.rating.toFixed(1)} (${pkg.reviews} reviews)`,
    summary: pkg.summary,
    mainInclusions: pkg.mainInclusions,
    priceUsd: pkg.priceUsd,
  };
}
