'use client';

import { useRef, useState, useTransition } from 'react';
import { useLanguage } from '@/hooks/use-preferences';
import type { TranslationKey } from '@/i18n/en';
import { AUTH_FIELDS, validateAuth, type AuthErrors, type AuthField, type AuthForm, type AuthValues } from '@/lib/auth';

const EMPTY: AuthValues = { name: '', email: '', phone: '', location: '', code: '', current: '', password: '', confirm: '' };

/** Values, validation and submit states shared by the sign-in popup and the account forms. */
export function useAccountForm(initial: Partial<AuthValues> = {}) {
  const { t } = useLanguage();
  const [values, setValues] = useState<AuthValues>({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState<AuthErrors>({});
  const [formError, setFormError] = useState<TranslationKey | null>(null);
  const [notice, setNotice] = useState<TranslationKey | null>(null);
  const [pending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  function field(name: AuthField) {
    return {
      name,
      value: values[name],
      error: errors[name] && t(errors[name]),
      onChange: (value: string) => {
        setValues((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setNotice(null);
      },
    };
  }

  /** Empties the passwords and code, and clears every message except `message`. */
  function reset(message: TranslationKey | null = null) {
    setValues((current) => ({ ...current, code: '', current: '', password: '', confirm: '' }));
    setErrors({});
    setFormError(null);
    setNotice(message);
  }

  /** Shows the errors and moves to the first one. True when there are none. */
  function validate(form: AuthForm) {
    const found = validateAuth(form, values);
    setErrors(found);
    const firstInvalid = AUTH_FIELDS[form].find((name) => found[name]);
    if (firstInvalid) formRef.current?.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
    return !firstInvalid;
  }

  /** Runs a task that returns the error to show, or null. */
  function run(task: () => Promise<TranslationKey | null>) {
    setFormError(null);
    setNotice(null);
    startTransition(async () => {
      try {
        setFormError(await task());
      } catch {
        setFormError('err_auth');
      }
    });
  }

  return { values, field, reset, validate, run, pending, formError, notice, setNotice, formRef };
}
