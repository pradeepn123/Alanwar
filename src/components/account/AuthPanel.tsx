'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, useTransition, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { site, whatsappUrl } from '@/data/site';
import { useAccount, useLanguage } from '@/hooks/use-preferences';
import type { TranslationKey } from '@/i18n/en';
import { authenticate, validateCredentials, type AuthErrors, type AuthMode, type Credentials } from '@/lib/auth';
import { AuthField } from './AuthField';

const benefits: { icon: string; text: TranslationKey }[] = [
  { icon: 'heart', text: 'auth_benefit_saved' },
  { icon: 'bolt', text: 'auth_benefit_forms' },
  { icon: 'headset', text: 'auth_benefit_support' },
];

export function AuthPanel({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage();
  const { setAccount } = useAccount();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [values, setValues] = useState<Credentials>({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<AuthErrors>({});
  const [formError, setFormError] = useState<TranslationKey | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [pending, startTransition] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const isSignup = mode === 'signup';

  function switchMode(next: AuthMode) {
    setMode(next);
    setErrors({});
    setFormError(null);
  }

  function field(name: keyof Credentials) {
    return {
      name,
      value: values[name],
      error: errors[name] && t(errors[name]),
      onChange: (value: string) => {
        setValues({ ...values, [name]: value });
        setErrors({ ...errors, [name]: undefined });
      },
    };
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    const found = validateCredentials(mode, values);
    setErrors(found);
    const firstInvalid = (['name', 'email', 'password'] as const).find((name) => found[name]);
    if (firstInvalid) {
      form.current?.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    startTransition(async () => {
      try {
        const result = await authenticate(mode, values);
        if (result.ok) {
          setAccount(result.account);
          onClose();
        } else setFormError(result.error);
      } catch {
        setFormError('err_auth');
      }
    });
  }

  return (
    <div className="auth">
      <div className="auth-aside">
        <Image src="/images/dest/muscat.jpg" alt="" fill sizes="380px" />
        <Image src="/images/brand/logo-white.png" alt={site.name} width={158} height={46} className="auth-logo" />
        <div>
          <p className="auth-aside-title">{t('auth_aside')}</p>
          <ul>
            {benefits.map((benefit) => <li key={benefit.text}><Icon name={benefit.icon} /> {t(benefit.text)}</li>)}
          </ul>
        </div>
      </div>

      <div className="auth-main">
        <h3>{t(isSignup ? 'auth_signup_title' : 'auth_signin_title')}</h3>
        <p className="modal-sub">{t(isSignup ? 'auth_signup_sub' : 'auth_signin_sub')}</p>

        <form className="auth-form" ref={form} onSubmit={handleSubmit} noValidate>
          {isSignup && (
            <AuthField label={t('f_name')} icon="user" autoComplete="name" placeholder={t('auth_name_ph')} {...field('name')} />
          )}
          <AuthField label={t('f_email')} icon="envelope" type="email" autoComplete="email" placeholder="you@example.com" autoFocusInModal {...field('email')} />
          <AuthField
            label={t('auth_password')}
            icon="lock"
            type={showPassword ? 'text' : 'password'}
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            hint={isSignup ? t('auth_password_hint') : undefined}
            action={
              <button
                type="button"
                className="auth-reveal"
                aria-label={t(showPassword ? 'auth_hide' : 'auth_show')}
                onClick={() => setShowPassword(!showPassword)}
              >
                <Icon name={showPassword ? 'eye-slash' : 'eye'} variant="regular" />
              </button>
            }
            {...field('password')}
          />
          {!isSignup && (
            <a className="auth-forgot" href={whatsappUrl('Hello, I forgot the password for my account.')} target="_blank" rel="noopener">
              {t('auth_forgot')}
            </a>
          )}
          {formError && <p className="form-error" role="alert">{t(formError)}</p>}
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={pending}>
            {t(isSignup ? 'auth_create' : 'sign_in')}
          </button>
        </form>

        {isSignup && (
          <p className="auth-legal">
            {t('auth_agree')} <Link href="/policies/terms" onClick={onClose}>{t('auth_terms')}</Link> {t('auth_and')}{' '}
            <Link href="/policies/privacy" onClick={onClose}>{t('auth_privacy')}</Link>.
          </p>
        )}
        <p className="auth-switch">
          {t(isSignup ? 'auth_have' : 'auth_new')}{' '}
          <button type="button" onClick={() => switchMode(isSignup ? 'signin' : 'signup')}>{t(isSignup ? 'sign_in' : 'auth_create')}</button>
        </p>
      </div>
    </div>
  );
}
