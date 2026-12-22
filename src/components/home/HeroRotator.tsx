'use client';

import { useEffect, useState } from 'react';
import { heroWords } from '@/data/home';
import { useReducedMotion } from '@/hooks/use-browser-state';
import { useLanguage } from '@/hooks/use-preferences';

const WORD_MS = 2600;

export function HeroRotator({ paused }: { paused: boolean }) {
  const { language } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const words = heroWords[language];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = setInterval(() => setStep((current) => current + 1), WORD_MS);
    return () => clearInterval(timer);
  }, [reducedMotion, paused]);

  const current = step % words.length;
  const previous = step > 0 ? (step - 1) % words.length : -1;

  return (
    <span className="hero-rotator">
      {words.map((word, i) => (
        <span key={word} className={i === current ? 'is-in' : i === previous ? 'is-out' : undefined} aria-hidden={i !== current}>
          {word}
        </span>
      ))}
    </span>
  );
}
