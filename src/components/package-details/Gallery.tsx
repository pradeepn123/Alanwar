'use client';

import Image from 'next/image';
import { useState, type UIEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Modal } from '@/components/ui/Modal';
import type { Photo } from '@/data/package-types';
import { useLanguage } from '@/hooks/use-preferences';
import { PhotoViewer } from './PhotoViewer';

/** The desktop grid shows this many; the rest are in the viewer. */
const GRID_MAX = 5;

function tileSizes(index: number, count: number) {
  if (count === 1) return '(max-width: 1300px) 100vw, 1240px';
  if (count === 2) return '(max-width: 768px) 100vw, 620px';
  return index === 0 ? '(max-width: 768px) 100vw, 820px' : '(max-width: 768px) 100vw, 620px';
}

/** A photo grid on wide screens and a swipeable slider on phones. Every photo opens the full-screen viewer. */
export function Gallery({ photos }: { photos: Photo[] }) {
  const { t } = useLanguage();
  const [openAt, setOpenAt] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);

  if (photos.length === 0) return null;

  const trackSlide = (event: UIEvent<HTMLDivElement>) => {
    const { scrollLeft, clientWidth } = event.currentTarget;
    // scrollLeft is negative in right-to-left layouts.
    setSlide(Math.round(Math.abs(scrollLeft) / clientWidth));
  };

  return (
    <div className="gallery">
      <div className="gallery-track" data-count={Math.min(photos.length, GRID_MAX)} onScroll={trackSlide}>
        {photos.map((photo, i) => (
          <button key={photo.src} type="button" className="gallery-tile" aria-haspopup="dialog" onClick={() => setOpenAt(i)}>
            <Image src={photo.src} alt={photo.alt} fill preload={i === 0} sizes={tileSizes(i, photos.length)} />
          </button>
        ))}
      </div>

      {photos.length > 1 && (
        <>
          <button type="button" className="all-photos" onClick={() => setOpenAt(0)}>
            <Icon name="images" variant="regular" /> {t('photos_all')} ({photos.length})
          </button>
          <span className="gallery-count" aria-hidden="true">
            <bdi dir="ltr">
              {slide + 1} / {photos.length}
            </bdi>
          </span>
        </>
      )}

      <Modal open={openAt !== null} onClose={() => setOpenAt(null)} label={t('photos_all')} size="full">
        <PhotoViewer photos={photos} start={openAt ?? 0} />
      </Modal>
    </div>
  );
}
