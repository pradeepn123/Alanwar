'use client';

import type { FormEvent } from 'react';
import { useAccount } from '@/hooks/use-account';
import { useAccountForm } from '@/hooks/use-account-form';
import { useLanguage } from '@/hooks/use-preferences';
import { updateProfile } from '@/lib/accounts';
import { latinDigits } from '@/lib/auth';
import { AuthField } from './AuthField';

export function EditProfileForm() {
  const { account } = useAccount();
  const { t } = useLanguage();
  const { values, field, validate, run, pending, formError, notice, setNotice, formRef } = useAccountForm({
    name: account?.name, email: account?.email, phone: account?.phone, location: account?.location,
  });
  if (!account) return null;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!account || !validate('profile')) return;
    run(async () => {
      const result = await updateProfile(account.id, values);
      if (!result.ok) return result.error;
      setNotice('acct_saved');
      return null;
    });
  }

  return (
    <>
      <div className="policy-doc-header">
        <span className="eyebrow">{t('acct_settings_tag')}</span>
        <h2>{t('acct_edit')}</h2>
      </div>
      <form className="auth-form acct-form" ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="auth-row">
          <AuthField label={t('f_name')} icon="user" autoComplete="name" {...field('name')} />
          <AuthField label={t('f_email')} icon="envelope" type="email" autoComplete="email" {...field('email')} />
        </div>
        <div className="auth-row">
          <AuthField label={t('auth_phone')} icon="phone" type="tel" autoComplete="tel" {...field('phone')} onChange={(value) => field('phone').onChange(latinDigits(value))} />
          <AuthField label={t('acct_location')} icon="location-dot" autoComplete="address-level2" placeholder={t('acct_location_ph')} {...field('location')} />
        </div>
        {formError && <p className="form-error" role="alert">{t(formError)}</p>}
        {notice && <p className="form-note" role="status">{t(notice)}</p>}
        <button type="submit" className="btn btn-primary" disabled={pending}>{t('acct_save')}</button>
      </form>
    </>
  );
}
