'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { ItineraryDay } from '@/data/package-types';

export function Itinerary({ days }: { days: ItineraryDay[] }) {
  const [openDay, setOpenDay] = useState<number | null>(0);

  return (
    <div className="itin">
      {days.map((day, i) => {
        const open = i === openDay;
        return (
          <div className={`itin-item${open ? ' open' : ''}`} key={day.title}>
            <button type="button" className="itin-header" aria-expanded={open} onClick={() => setOpenDay(open ? null : i)}>
              <span className="itin-title">
                <span className="itin-day">DAY {String(i + 1).padStart(2, '0')}</span>
                <strong>{day.title}</strong>
              </span>
              <Icon name="chevron-down" className="itin-chevron" />
            </button>
            <div className="itin-body">
              <p>{day.description}</p>
              {day.transfer && (
                <div className="itin-block">
                  <span className="itin-label"><Icon name="car-side" /> {day.transfer.label}</span>
                  <h5>{day.transfer.title}</h5>
                  <div className="route">
                    <div className="route-box"><small>From</small><Icon name="plane-arrival" /> {day.transfer.from}</div>
                    <div className="route-box"><small>To</small><Icon name="hotel" /> {day.transfer.to}</div>
                  </div>
                </div>
              )}
              {day.photos && (
                <div className="itin-photos">
                  {day.photos.map((photo) => (
                    <Image key={photo.src} src={photo.src} alt={photo.alt} width={400} height={250} sizes="(max-width: 768px) 100vw, 380px" />
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
