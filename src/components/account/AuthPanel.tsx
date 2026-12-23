'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/data/site';
import { useAccountForm } from '@/hooks/use-account-form';
import { useLanguage } from '@/hooks/use-preferences';
import type { TranslationKey } from '@/i18n/en';
import { requestPasswordReset, RESET_IS_DEMO, resetPassword, signIn, signUp } from '@/lib/accounts';
import { CODE_LENGTH, latinDigits, type AuthMode } from '@/lib/auth';
import { AuthField } from './AuthField';
import { usePasswordReveal } from './usePasswordReveal';

const benefits: { icon: string; text: TranslationKey }[] = [
  { icon: 'ticket', text: 'auth_benefit_track' },
  { icon: 'bolt', text: 'auth_benefit_forms' },
  { icon: 'headset', text: 'auth_benefit_support' },
];

const text: Record<AuthMode, { title: TranslationKey; sub: TranslationKey; submit: TranslationKey }> = {
  signin: { title: 'auth_signin_title', sub: 'auth_signin_sub', submit: 'sign_in' },
  signup: { title: 'auth_signup_title', sub: 'auth_signup_sub', submit: 'auth_create' },
  forgot: { title: 'auth_forgot_title', sub: 'auth_forgot_sub', submit: 'auth_send_code' },
  reset: { title: 'auth_reset_title', sub: 'auth_reset_sub', submit: 'auth_reset_submit' },
};

export function AuthPanel({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage();
  const router = useRouter();
  const inAccount = usePathname().startsWith('/account');
  const [mode, setMode] = useState<AuthMode>('signin');
  const { values, field, reset, validate, run, pending, formError, notice, setNotice, formRef } = useAccountForm();
  const { type: passwordType, reveal, hide } = usePasswordReveal();

  // The control that was clicked is gone after a step change, so move focus to the new step.
  useEffect(() => {
    formRef.current?.querySelector('input')?.focus();
  }, [mode, formRef]);

  function switchMode(next: AuthMode, message: TranslationKey | null = null) {
    setMode(next);
    reset(message);
    hide();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!validate(mode)) return;
    run(async () => {
      if (mode === 'forgot') {
        const result = await requestPasswordReset(values.email);
        if (!result.ok) return result.error;
        switchMode('reset');
      } else if (mode === 'reset') {
        const result = await resetPassword(values.email, values.password);
        if (!result.ok) return result.error;
        switchMode('signin', 'auth_reset_done');
      } else {
        const result = await (mode === 'signup' ? signUp(values) : signIn(values.email, values.password));
        if (!result.ok) return result.error;
        onClose();
        if (!inAccount) router.push('/account');
      }
      return null;
    });
  }

  const resend = () =>
    run(async () => {
      const result = await requestPasswordReset(values.email);
      if (!result.ok) return result.error;
      setNotice('auth_resent');
      return null;
    });

  const newPasswordFields = (
    <div className="auth-row">
      <AuthField label={t(mode === 'reset' ? 'auth_new_password' : 'auth_password')} icon="lock" type={passwordType} autoComplete="new-password" hint={t('auth_password_hint')} action={reveal} {...field('password')} />
      <AuthField label={t('auth_confirm')} icon="lock" type={passwordType} autoComplete="new-password" {...field('confirm')} />
    </div>
  );
  const emailField = <AuthField label={t('f_email')} icon="envelope" type="email" autoComplete="email" placeholder="you@example.com" autoFocusInModal {...field('email')} />;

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
        <h3>{t(text[mode].title)}</h3>
        <p className="modal-sub">
          {t(text[mode].sub)}
          {mode === 'reset' && <> <bdi className="auth-email">{values.email.trim()}</bdi></>}
        </p>

        <form className="auth-form" ref={formRef} onSubmit={handleSubmit} noValidate>
          {notice && <p className="form-note" role="status">{t(notice)}</p>}
          {mode === 'signin' && (
            <>
              {emailField}
              <AuthField label={t('auth_password')} icon="lock" type={passwordType} autoComplete="current-password" action={reveal} {...field('password')} />
              <button type="button" className="auth-forgot" onClick={() => switchMode('forgot')}>{t('auth_forgot')}</button>
            </>
          )}
          {mode === 'signup' && (
            <>
              <div className="auth-row">
                <AuthField label={t('f_name')} icon="user" autoComplete="name" placeholder={t('auth_name_ph')} {...field('name')} />
                <AuthField label={t('auth_phone')} icon="phone" type="tel" autoComplete="tel" placeholder="+968 9000 0000" {...field('phone')} onChange={(value) => field('phone').onChange(latinDigits(value))} />
              </div>
              {emailField}
              {newPasswordFields}
            </>
          )}
          {mode === 'forgot' && emailField}
          {mode === 'reset' && (
            <>
              <AuthField
                label={t('auth_code')}
                icon="key"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="000000"
                hint={RESET_IS_DEMO ? t('auth_code_demo') : undefined}
                {...field('code')}
                onChange={(value) => field('code').onChange(latinDigits(value).replace(/\D/g, '').slice(0, CODE_LENGTH))}
              />
              <button type="button" className="auth-forgot" disabled={pending} onClick={resend}>{t('auth_resend')}</button>
              {newPasswordFields}
            </>
          )}
          {formError && <p className="form-error" role="alert">{t(formError)}</p>}
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={pending}>{t(text[mode].submit)}</button>
        </form>

        {mode === 'signup' && (
          <p className="auth-legal">
            {t('auth_agree')} <Link href="/policies/terms" onClick={onClose}>{t('auth_terms')}</Link> {t('auth_and')}{' '}
            <Link href="/policies/privacy" onClick={onClose}>{t('auth_privacy')}</Link>.
          </p>
        )}
        <p className="auth-switch">
          {mode === 'signin' && <>{t('auth_new')} <button type="button" onClick={() => switchMode('signup')}>{t('auth_create')}</button></>}
          {mode === 'signup' && <>{t('auth_have')} <button type="button" onClick={() => switchMode('signin')}>{t('sign_in')}</button></>}
          {mode === 'forgot' && <button type="button" onClick={() => switchMode('signin')}>{t('auth_back')}</button>}
          {mode === 'reset' && <button type="button" onClick={() => switchMode('forgot')}>{t('auth_other_email')}</button>}
        </p>
      </div>
    </div>
  );
}
