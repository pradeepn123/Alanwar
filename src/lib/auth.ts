import type { Account } from '@/hooks/use-preferences';
import type { TranslationKey } from '@/i18n/en';

export type AuthMode = 'signin' | 'signup';
export type Credentials = { name: string; email: string; password: string };
export type AuthErrors = Partial<Record<keyof Credentials, TranslationKey>>;
export type AuthResult = { ok: true; account: Account } | { ok: false; error: TranslationKey };

export const MIN_PASSWORD = 8;

/**
 * DEMO ONLY: accepts any valid-looking details and never checks or stores the
 * password. Replace the body with a call to a real auth service; the popup
 * already handles the waiting and error states.
 */
export async function authenticate(mode: AuthMode, { name, email }: Credentials): Promise<AuthResult> {
  return { ok: true, account: { name: mode === 'signup' ? name.trim() : '', email: email.trim() } };
}

export function validateCredentials(mode: AuthMode, { name, email, password }: Credentials): AuthErrors {
  const errors: AuthErrors = {};
  if (mode === 'signup' && !name.trim()) errors.name = 'err_name';
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'err_email';
  if (!password) errors.password = 'err_password';
  else if (mode === 'signup' && password.length < MIN_PASSWORD) errors.password = 'err_password_short';
  return errors;
}
