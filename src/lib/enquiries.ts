import type { Language } from '@/hooks/use-preferences';
import type { Account } from '@/lib/accounts';
import { createPersistentStore } from '@/lib/persistent-store';
import type { Voucher } from '@/lib/voucher';

export type EnquiryTrip = {
  travellers: Record<Language, string>;
  /** YYYY-MM, used when no exact date was picked. */
  month?: string | null;
  /** Total for everyone travelling, when the visitor came from a package page. */
  totalUsd?: number;
};

/** A sent inquiry, with everything its voucher shows. */
export type Enquiry = {
  voucher: Voucher;
  trip: EnquiryTrip;
  /** YYYY-MM-DD */
  issuedOn: string;
  /** Account id, or null when it was sent without signing in. */
  owner: string | null;
};

function isEnquiry(value: unknown): value is Enquiry {
  if (typeof value !== 'object' || value === null) return false;
  const { voucher, trip, issuedOn } = value as Partial<Enquiry>;
  return typeof voucher?.reference === 'string' && typeof voucher.package?.title === 'string' && typeof trip?.travellers?.en === 'string' && typeof issuedOn === 'string';
}

/** Sent inquiries kept in this browser, newest first. */
export const enquiriesStore = createPersistentStore<Enquiry[]>(
  'alanwar.enquiries', [], (v): v is Enquiry[] => Array.isArray(v) && v.every(isEnquiry),
);

export const saveEnquiry = (enquiry: Enquiry) => enquiriesStore.set([enquiry, ...enquiriesStore.get()]);

/** Gives inquiries sent before signing in, with the same email, to the account. */
export function claimGuestEnquiries({ id, email }: Account) {
  const isTheirs = ({ owner, voucher }: Enquiry) => owner === null && voucher.email.toLowerCase() === email.toLowerCase();
  const all = enquiriesStore.get();
  if (all.some(isTheirs)) enquiriesStore.set(all.map((enquiry) => (isTheirs(enquiry) ? { ...enquiry, owner: id } : enquiry)));
}
