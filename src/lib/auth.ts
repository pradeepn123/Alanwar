import type { TranslationKey } from '@/i18n/en';

/** `forgot` asks for the email, `reset` takes the emailed code and the new password. */
export type AuthMode = 'signin' | 'signup' | 'forgot' | 'reset';
/** Every form that edits account details. */
export type AuthForm = AuthMode | 'profile' | 'password';
export type AuthField = 'name' | 'email' | 'phone' | 'location' | 'code' | 'current' | 'password' | 'confirm';
export type AuthValues = Record<AuthField, string>;
export type AuthErrors = Partial<Record<AuthField, TranslationKey>>;
export type AuthFailure = { ok: false; error: TranslationKey };

export const MIN_PASSWORD = 8;
export const CODE_LENGTH = 6;

/** The fields each form checks, in order. */
export const AUTH_FIELDS: Record<AuthForm, AuthField[]> = {
  signin: ['email', 'password'],
  signup: ['name', 'phone', 'email', 'password', 'confirm'],
  forgot: ['email'],
  reset: ['code', 'password', 'confirm'],
  profile: ['name', 'email', 'phone'],
  password: ['current', 'password', 'confirm'],
};

/** Arabic keyboards type ٠-٩. */
export const latinDigits = (value: string) => value.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));

function isPhone(value: string) {
  const digits = value.replace(/\D/g, '').length;
  return /^\+?[\d\s()-]+$/.test(value) && digits >= 8 && digits <= 15;
}

export function validateAuth(form: AuthForm, values: AuthValues): AuthErrors {
  const checks: Record<AuthField, () => TranslationKey | undefined> = {
    location: () => undefined,
    current: () => (values.current ? undefined : 'err_password'),
    name: () => (values.name.trim() ? undefined : 'err_name'),
    email: () => (/^\S+@\S+\.\S+$/.test(values.email.trim()) ? undefined : 'err_email'),
    phone: () => (isPhone(values.phone.trim()) ? undefined : 'err_phone'),
    code: () => (values.code.length === CODE_LENGTH ? undefined : 'err_code'),
    password: () => {
      if (!values.password) return 'err_password';
      return form !== 'signin' && values.password.length < MIN_PASSWORD ? 'err_password_short' : undefined;
    },
    confirm: () => {
      if (!values.confirm) return 'err_confirm';
      return values.confirm === values.password ? undefined : 'err_confirm_match';
    },
  };
  const errors: AuthErrors = {};
  for (const field of AUTH_FIELDS[form]) {
    const error = checks[field]();
    if (error) errors[field] = error;
  }
  return errors;
}
