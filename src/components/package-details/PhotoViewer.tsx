'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { Photo } from '@/data/package-types';
import { useLanguage } from '@/hooks/use-preferences';

const SWIPE_MIN = 45;

/** Contents of the full-screen gallery dialog. Move with the arrows, thumbnails, arrow keys or a swipe. */
export function PhotoViewer({ photos, start }: { photos: Photo[]; start: number }) {
  const { language, t } = useLanguage();
  const [index, setIndex] = useState(start);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const count = photos.length;
  const forward = language === 'ar' ? -1 : 1;

  const move = useCallback((step: number) => setIndex((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      move(event.key === 'ArrowRight' ? forward : -forward);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [move, forward]);

  useEffect(() => {
    thumbs.current?.children[index]?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [index]);

  const onTouchStart = (event: TouchEvent) => {
    // A second finger means pinch-zoom, not a swipe.
    touch.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.x;
    const dy = event.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? forward : -forward);
  };

  // The neighbours are kept mounted so the next photo is already loaded.
  const nearby = new Set([index, (index + 1) % count, (index - 1 + count) % count]);

  return (
    <div className="viewer">
      <div className="viewer-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onTouchCancel={() => (touch.current = null)}>
        {photos.map(
          (photo, i) =>
            nearby.has(i) && (
              <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" className={i === index ? 'is-current' : undefined} />
            ),
        )}
        {count > 1 && (
          <>
            <button type="button" className="viewer-arrow viewer-arrow--prev" aria-label={t('photo_prev')} onClick={() => move(-1)}>
              <Icon name="chevron-left" />
            </button>
            <button type="button" className="viewer-arrow viewer-arrow--next" aria-label={t('photo_next')} data-autofocus onClick={() => move(1)}>
              <Icon name="chevron-right" />
            </button>
          </>
        )}
      </div>

      <p className="viewer-caption" aria-live="polite">
        {count > 1 && (
          <span dir="ltr">
            {index + 1} / {count}
          </span>
        )}
        {photos[index].alt}
      </p>

      {count > 1 && (
        <div className="viewer-thumbs" ref={thumbs}>
          {photos.map((photo, i) => (
            <button key={photo.src} type="button" aria-label={photo.alt} aria-current={i === index || undefined} onClick={() => setIndex(i)}>
              <Image src={photo.src} alt="" fill sizes="96px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
