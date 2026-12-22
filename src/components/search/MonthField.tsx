'use client';

import { useLanguage } from '@/hooks/use-preferences';
import { useTrip } from '@/hooks/use-trip';
import { formatMonth, upcomingMonths } from '@/lib/dates';
import { PopoverField } from './PopoverField';

export function MonthField() {
  const { language, t } = useLanguage();
  const { trip, updateTrip } = useTrip();

  return (
    <PopoverField label={t('when')} value={trip.month ? formatMonth(trip.month, language) : t('flexible_dates')} icon="calendar" iconVariant="regular">
      {(close) => {
        const months = upcomingMonths();
        const years = [...new Set(months.map((month) => month.slice(0, 4)))];
        const choose = (month: string | null) => {
          updateTrip({ month });
          close();
        };
        return (
          <>
            <button type="button" className="month-option month-option--wide" aria-pressed={trip.month === null} onClick={() => choose(null)}>
              {t('flexible_dates')}
            </button>
            {years.map((year) => (
              <div key={year} role="group" aria-label={year}>
                <div className="dest-group-title">{year}</div>
                <div className="month-grid">
                  {months.filter((month) => month.startsWith(year)).map((month) => (
                    <button key={month} type="button" className="month-option" aria-pressed={trip.month === month} onClick={() => choose(month)}>
                      {formatMonth(month, language, true)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </>
        );
      }}
    </PopoverField>
  );
}
