'use client';

import { useId, type ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';

type AuthFieldProps = {
  label: string;
  name: string;
  icon: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  inputMode?: 'numeric';
  autoComplete: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  action?: ReactNode;
  autoFocusInModal?: boolean;
};

export function AuthField({ label, name, icon, value, onChange, type = 'text', inputMode, autoComplete, placeholder, hint, error, action, autoFocusInModal }: AuthFieldProps) {
  const id = useId();
  const note = error ?? hint;
  return (
    <div className={`auth-field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="auth-input">
        <Icon name={icon} />
        <input
          id={id}
          name={name}
          type={type}
          inputMode={inputMode}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${id}-note` : undefined}
          data-autofocus={autoFocusInModal || undefined}
          onChange={(event) => onChange(event.target.value)}
        />
        {action}
      </div>
      {note && <small id={`${id}-note`}>{note}</small>}
    </div>
  );
}
