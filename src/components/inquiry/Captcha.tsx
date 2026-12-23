'use client';

import { useEffect, useRef, useState } from 'react';
import { verifyCaptcha } from '@/app/actions/captcha';
import { Icon } from '@/components/ui/Icon';
import { useLanguage } from '@/hooks/use-preferences';

const CODE_LENGTH = 6;

type Challenge = { image: string; token: string };
type Status = 'idle' | 'valid' | 'wrong' | 'expired' | 'load-failed';

type CaptchaProps = {
  /** True once the code is confirmed, or when it could not be checked early and the server must decide on submit. */
  onReadyChange: (ready: boolean) => void;
  /** Set when the server turned down the previous captcha. */
  expired?: boolean;
};

async function fetchChallenge(): Promise<Challenge> {
  const response = await fetch('/api/captcha', { cache: 'no-store' });
  if (!response.ok) throw new Error(`Captcha request failed with ${response.status}`);
  return response.json();
}

export function Captcha({ onReadyChange, expired = false }: CaptchaProps) {
  const { t } = useLanguage();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState<Status>(expired ? 'expired' : 'idle');
  const input = useRef<HTMLInputElement>(null);
  // Goes up with every new picture or keystroke, so late replies can be ignored.
  const latest = useRef(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let active = true;
    fetchChallenge().then(
      (next) => { if (active) setChallenge(next); },
      () => { if (active) setStatus('load-failed'); },
    );
    return () => { active = false; };
  }, [round]);

  function refresh(nextStatus: Status = 'idle') {
    setChallenge(null);
    setAnswer('');
    setStatus(nextStatus);
    onReadyChange(false);
    latest.current += 1;
    setRound((n) => n + 1);
    input.current?.focus();
  }

  async function handleChange(value: string) {
    setAnswer(value);
    if (!challenge) return;
    const id = ++latest.current;
    setStatus('idle');
    onReadyChange(false);
    if (value.trim().length < CODE_LENGTH) return;
    try {
      const result = await verifyCaptcha(challenge.token, value);
      if (id !== latest.current) return;
      if (result === 'expired') return refresh('expired');
      setStatus(result);
      onReadyChange(result === 'valid');
    } catch {
      if (id === latest.current) onReadyChange(true);
    }
  }

  const failed = status === 'wrong' || status === 'expired' || status === 'load-failed';

  return (
    <div className={`captcha-box${status === 'valid' ? ' is-valid' : failed ? ' is-error' : ''}`}>
      <label htmlFor="inqCaptcha">{t('captcha_label')}</label>
      <div className="captcha-row">
        <div className="captcha-visual">
          {/* eslint-disable-next-line @next/next/no-img-element -- generated per visitor, nothing to optimise */}
          {challenge ? <img className="captcha-image" src={challenge.image} alt={t('captcha_alt')} width={168} height={48} /> : <span className="captcha-image" />}
          <button type="button" className="captcha-refresh" aria-label={t('captcha_refresh')} title={t('captcha_refresh')} onClick={() => refresh()}>
            <Icon name="rotate-right" />
          </button>
        </div>
        <input type="hidden" name="captchaToken" value={challenge?.token ?? ''} />
        <input
          ref={input}
          className="input captcha-input"
          id="inqCaptcha"
          name="captcha"
          placeholder={t('captcha_placeholder')}
          maxLength={CODE_LENGTH}
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          required
          aria-invalid={status === 'wrong'}
          aria-describedby="inqCaptchaStatus"
          value={answer}
          onChange={(e) => handleChange(e.target.value)}
        />
      </div>
      <p className="captcha-status" id="inqCaptchaStatus" aria-live="polite">
        {status === 'valid' && <><Icon name="circle-check" /> {t('captcha_valid')}</>}
        {status === 'wrong' && <><Icon name="circle-exclamation" /> {t('captcha_wrong')}</>}
        {status === 'expired' && <><Icon name="circle-exclamation" /> {t('captcha_expired')}</>}
        {status === 'load-failed' && <><Icon name="circle-exclamation" /> {t('captcha_load_failed')}</>}
      </p>
    </div>
  );
}
