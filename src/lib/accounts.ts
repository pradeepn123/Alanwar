/**
 * Accounts kept in this browser only: they do not follow the visitor to another
 * device and the agency cannot see them. To use a real service, replace the
 * bodies of the async functions here; the forms already handle waiting and errors.
 */
import type { AuthFailure } from '@/lib/auth';
import { todayIso } from '@/lib/dates';
import { claimGuestEnquiries } from '@/lib/enquiries';
import { createPersistentStore } from '@/lib/persistent-store';

export type Account = {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  /** YYYY-MM-DD */
  joinedOn: string;
};
type PasswordRecord = { salt: string; hash: string };
type StoredAccount = Account & { password: PasswordRecord };
type Outcome = { ok: true } | AuthFailure;

const TEXT_FIELDS = ['id', 'name', 'email', 'phone', 'location', 'joinedOn'] as const;
const isStoredAccount = (v: unknown): v is StoredAccount => {
  if (typeof v !== 'object' || v === null) return false;
  const record = v as Record<string, unknown>;
  return TEXT_FIELDS.every((field) => typeof record[field] === 'string') && typeof record.password === 'object' && record.password !== null;
};

export const accountsStore = createPersistentStore<StoredAccount[]>(
  'alanwar.accounts', [], (v): v is StoredAccount[] => Array.isArray(v) && v.every(isStoredAccount),
);
/** Id of the signed-in account. */
export const sessionStore = createPersistentStore<string | null>(
  'alanwar.account', null, (v): v is string | null => v === null || typeof v === 'string',
);

const sameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
const findByEmail = (email: string) => accountsStore.get().find((account) => sameEmail(account.email, email));
const fail = (error: AuthFailure['error']): AuthFailure => ({ ok: false, error });

const toHex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

/** Only a salted hash is saved, so the password itself cannot be read back from the browser. */
async function hashPassword(password: string, salt: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600_000 }, key, 256);
  return toHex(new Uint8Array(bits));
}

async function createPassword(password: string): Promise<PasswordRecord> {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  return { salt, hash: await hashPassword(password, salt) };
}

const matches = async (password: string, saved: PasswordRecord) => (await hashPassword(password, saved.salt)) === saved.hash;

function patchAccount(id: string, changes: Partial<StoredAccount>) {
  accountsStore.set(accountsStore.get().map((account) => (account.id === id ? { ...account, ...changes } : account)));
}

function startSession(account: Account) {
  claimGuestEnquiries(account);
  sessionStore.set(account.id);
}

export async function signUp(details: { name: string; email: string; phone: string; password: string }): Promise<Outcome> {
  if (findByEmail(details.email)) return fail('err_email_taken');
  const password = await createPassword(details.password);
  const account: StoredAccount = {
    id: crypto.randomUUID(),
    name: details.name.trim(),
    email: details.email.trim(),
    phone: details.phone.trim(),
    location: '',
    joinedOn: todayIso(),
    password,
  };
  accountsStore.set([...accountsStore.get(), account]);
  startSession(account);
  return { ok: true };
}

export async function signIn(email: string, password: string): Promise<Outcome> {
  const account = findByEmail(email);
  if (!account) return fail('err_no_account');
  if (!(await matches(password, account.password))) return fail('err_wrong_password');
  startSession(account);
  return { ok: true };
}

export const signOut = () => sessionStore.set(null);

export async function updateProfile(id: string, details: Pick<Account, 'name' | 'email' | 'phone' | 'location'>): Promise<Outcome> {
  const owner = findByEmail(details.email);
  if (owner && owner.id !== id) return fail('err_email_taken');
  patchAccount(id, {
    name: details.name.trim(),
    email: details.email.trim(),
    phone: details.phone.trim(),
    location: details.location.trim(),
  });
  return { ok: true };
}

export async function changePassword(id: string, current: string, next: string): Promise<Outcome> {
  const account = accountsStore.get().find((candidate) => candidate.id === id);
  if (!account) return fail('err_auth');
  if (!(await matches(current, account.password))) return fail('err_current_password');
  if (current === next) return fail('err_same_password');
  patchAccount(id, { password: await createPassword(next) });
  return { ok: true };
}

/**
 * No reset email can be sent yet. In development any code is accepted so the
 * steps can be tried; the live site reports that resetting is not available.
 */
export const RESET_IS_DEMO = process.env.NODE_ENV === 'development';

export async function requestPasswordReset(email: string): Promise<Outcome> {
  if (!RESET_IS_DEMO) return fail('err_reset_unavailable');
  return findByEmail(email) ? { ok: true } : fail('err_no_account');
}

export async function resetPassword(email: string, password: string): Promise<Outcome> {
  if (!RESET_IS_DEMO) return fail('err_reset_unavailable');
  const account = findByEmail(email);
  if (!account) return fail('err_no_account');
  patchAccount(account.id, { password: await createPassword(password) });
  return { ok: true };
}
