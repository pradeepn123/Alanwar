'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Modal } from '@/components/ui/Modal';
import type { Photo } from '@/data/package-types';

/** Laid out for one, three or five photos. */
export function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState(false);
  const single = photos.length === 1;

  return (
    <div className="gallery" data-count={photos.length}>
      {photos.map((photo, i) => (
        <figure key={photo.src} className={i === 0 ? 'g-main' : undefined}>
          <Image src={photo.src} alt={photo.alt} fill preload={i === 0} sizes={single ? '(max-width: 1300px) 100vw, 1240px' : i === 0 ? '(max-width: 768px) 100vw, 820px' : '(max-width: 768px) 50vw, 410px'} />
        </figure>
      ))}
      {!single && (
        <button type="button" className="all-photos" onClick={() => setOpen(true)}>
          <Icon name="images" variant="regular" /> All photos
        </button>
      )}
      <Modal open={open} onClose={() => setOpen(false)} label="All photos" size="wide">
        <h3>All photos</h3>
        <div className="gallery-photos">
          {photos.map((photo) => (
            <Image key={photo.src} src={photo.src} alt={photo.alt} width={1024} height={683} sizes="(max-width: 1100px) 100vw, 1000px" />
          ))}
        </div>
      </Modal>
    </div>
  );
}
