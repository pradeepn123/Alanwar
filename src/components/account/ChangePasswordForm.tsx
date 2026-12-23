'use client';

import type { FormEvent } from 'react';
import { useAccount } from '@/hooks/use-account';
import { useAccountForm } from '@/hooks/use-account-form';
import { useLanguage } from '@/hooks/use-preferences';
import { changePassword } from '@/lib/accounts';
import { AuthField } from './AuthField';
import { usePasswordReveal } from './usePasswordReveal';

export function ChangePasswordForm() {
  const { account } = useAccount();
  const { t } = useLanguage();
  const { values, field, reset, validate, run, pending, formError, notice, formRef } = useAccountForm();
  const { type, reveal } = usePasswordReveal();
  if (!account) return null;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!account || !validate('password')) return;
    run(async () => {
      const result = await changePassword(account.id, values.current, values.password);
      if (!result.ok) return result.error;
      reset('acct_password_saved');
      return null;
    });
  }

  return (
    <>
      <div className="policy-doc-header">
        <span className="eyebrow">{t('acct_security_tag')}</span>
        <h2>{t('acct_password')}</h2>
      </div>
      <form className="auth-form acct-form" ref={formRef} onSubmit={handleSubmit} noValidate>
        {/* Tells password managers which login to update. */}
        <input type="text" name="username" autoComplete="username" value={account.email} readOnly hidden />
        <AuthField label={t('acct_current_password')} icon="lock" type={type} autoComplete="current-password" action={reveal} {...field('current')} />
        <div className="auth-row">
          <AuthField label={t('auth_new_password')} icon="lock" type={type} autoComplete="new-password" hint={t('auth_password_hint')} {...field('password')} />
          <AuthField label={t('auth_confirm')} icon="lock" type={type} autoComplete="new-password" {...field('confirm')} />
        </div>
        {formError && <p className="form-error" role="alert">{t(formError)}</p>}
        {notice && <p className="form-note" role="status">{t(notice)}</p>}
        <button type="submit" className="btn btn-primary" disabled={pending}>{t('auth_reset_submit')}</button>
      </form>
    </>
  );
}
