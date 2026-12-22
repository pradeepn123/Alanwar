import type { Account } from '@/hooks/use-preferences';
import type { TranslationKey } from '@/i18n/en';

/** `forgot` asks for the email, `reset` takes the emailed code and the new password. */
export type AuthMode = 'signin' | 'signup' | 'forgot' | 'reset';
export type AuthValues = { name: string; email: string; phone: string; code: string; password: string; confirm: string };
export type AuthField = keyof AuthValues;
export type AuthErrors = Partial<Record<AuthField, TranslationKey>>;
export type AuthFailure = { ok: false; error: TranslationKey };
export type AuthResult = { ok: true; account: Account } | AuthFailure;

export const MIN_PASSWORD = 8;
export const CODE_LENGTH = 6;

/** The fields each step shows, in order. */
export const AUTH_FIELDS: Record<AuthMode, AuthField[]> = {
  signin: ['email', 'password'],
  signup: ['name', 'phone', 'email', 'password', 'confirm'],
  forgot: ['email'],
  reset: ['code', 'password', 'confirm'],
};

/**
 * DEMO ONLY: accepts any valid-looking details and never checks or stores the
 * password. Replace the body with a call to a real auth service; the popup
 * already handles the waiting and error states.
 */
export async function authenticate(mode: 'signin' | 'signup', { name, email, phone }: AuthValues): Promise<AuthResult> {
  const isSignup = mode === 'signup';
  return { ok: true, account: { name: isSignup ? name.trim() : '', email: email.trim(), phone: isSignup ? phone.trim() : '' } };
}

/**
 * DEMO ONLY: no email is sent and any code is accepted, so both reset steps
 * work in development and report "not available" on the live site. Replace the
 * two functions below when a real auth service is connected.
 */
export const RESET_IS_DEMO = process.env.NODE_ENV === 'development';

export async function requestPasswordReset(email: string): Promise<{ ok: true } | AuthFailure> {
  if (RESET_IS_DEMO && email) return { ok: true };
  return { ok: false, error: 'err_reset_unavailable' };
}

export async function resetPassword({ code, password }: AuthValues): Promise<{ ok: true } | AuthFailure> {
  if (RESET_IS_DEMO && code && password) return { ok: true };
  return { ok: false, error: 'err_reset_unavailable' };
}

/** Arabic keyboards type ٠-٩. */
export const latinDigits = (value: string) => value.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));

function isPhone(value: string) {
  const digits = value.replace(/\D/g, '').length;
  return /^\+?[\d\s()-]+$/.test(value) && digits >= 8 && digits <= 15;
}

export function validateAuth(mode: AuthMode, values: AuthValues): AuthErrors {
  const checks: Record<AuthField, () => TranslationKey | undefined> = {
    name: () => (values.name.trim() ? undefined : 'err_name'),
    email: () => (/^\S+@\S+\.\S+$/.test(values.email.trim()) ? undefined : 'err_email'),
    phone: () => (isPhone(values.phone.trim()) ? undefined : 'err_phone'),
    code: () => (values.code.length === CODE_LENGTH ? undefined : 'err_code'),
    password: () => {
      if (!values.password) return 'err_password';
      return mode !== 'signin' && values.password.length < MIN_PASSWORD ? 'err_password_short' : undefined;
    },
    confirm: () => {
      if (!values.confirm) return 'err_confirm';
      return values.confirm === values.password ? undefined : 'err_confirm_match';
    },
  };
  const errors: AuthErrors = {};
  for (const field of AUTH_FIELDS[mode]) {
    const error = checks[field]();
    if (error) errors[field] = error;
  }
  return errors;
}
