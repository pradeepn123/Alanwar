'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Icon } from '@/components/ui/Icon';
import { heroSlides, popularSearches } from '@/data/home';
import { useReducedMotion } from '@/hooks/use-browser-state';
import { useLanguage } from '@/hooks/use-preferences';
import { searchHref } from '@/lib/packages';
import { HeroFeature } from './HeroFeature';
import { HeroRotator } from './HeroRotator';
import { HeroSearch } from './HeroSearch';

const SLIDE_MS = 7000;

export function Hero() {
  const [slide, setSlide] = useState(0);
  const reducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || offscreen) return;
    const timer = setInterval(() => {
      if (!document.hidden) setSlide((slide + 1) % heroSlides.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [slide, reducedMotion, offscreen]);

  return (
    <section ref={section} className={`hero${offscreen ? ' is-offscreen' : ''}`} aria-label="Featured destinations" style={{ '--slide-ms': `${SLIDE_MS}ms` } as CSSProperties}>
      <div className="hero-media">
        {heroSlides.map((item, i) => (
          <figure key={item.label} className={`hero-slide${i === slide ? ' is-active' : ''}`} aria-hidden={i !== slide}>
            <Image src={item.image} alt={item.alt} fill sizes="100vw" preload={i === 0} />
          </figure>
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-badge hero-anim">
            <span className="hero-badge-score"><Icon name="star" /> 4.9</span> {t('hero_badge')}
          </span>
          <h1 className="hero-anim">{t('hero_h1')}<br /><HeroRotator paused={offscreen} /></h1>
          <p className="hero-lead hero-anim">{t('hero_sub')}</p>
          <HeroSearch />
          <div className="hero-popular hero-anim">
            <span>{t('popular')}</span>
            {popularSearches.map((name) => <Link key={name} href={searchHref(name.toLowerCase())}>{name}</Link>)}
            <Link href="/packages">{t('view_all_short')}</Link>
          </div>
        </div>
        <HeroFeature slide={heroSlides[slide]} />
      </div>

      <div className="hero-controls">
        <div className="container">
          <div className="hero-dots" role="group" aria-label="Slides">
            {heroSlides.map((item, i) => (
              <button
                key={item.label}
                type="button"
                className={`hero-dot${i === slide ? ' is-active' : ''}`}
                aria-label={`Show slide ${i + 1}: ${item.label}`}
                aria-current={i === slide}
                onClick={() => setSlide(i)}
              >
                <b>0{i + 1}</b><span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
