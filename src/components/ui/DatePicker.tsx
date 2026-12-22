'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ToggleEvent } from 'react';
import { useLanguage } from '@/hooks/use-preferences';
import { addDays, addMonths, calendarDays, formatDate, formatMonth, todayIso, weekdayNames } from '@/lib/dates';
import { Icon } from './Icon';

type DatePickerProps = {
  id: string;
  label: string;
  /** YYYY-MM-DD, or an empty string. */
  value: string;
  onChange: (value: string) => void;
  /** Submits the value with a form under this name. */
  name?: string;
  required?: boolean;
  /** Highlights this many nights after the chosen day and shows the return date. */
  nights?: number;
  /** YYYY-MM to open on while no date is chosen. */
  initialMonth?: string | null;
};

const MONTHS_AHEAD = 24;
const GAP = 8;
const EDGE = 16;
/** Used to decide whether the calendar fits below the field. */
const PANEL_HEIGHT = 420;

export function DatePicker({ id, label, value, onChange, name, required, nights = 0, initialMonth }: DatePickerProps) {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [invalid, setInvalid] = useState(false);
  // The day that has keyboard focus; its month is the one on screen.
  const [cursor, setCursor] = useState('');
  const [hovered, setHovered] = useState('');
  const focusCursor = useRef(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // The panel is a native popover, so it is never clipped by the card or dialog around it.
  function place() {
    if (!trigger.current || !panel.current) return;
    const field = trigger.current.getBoundingClientRect();
    const { style, offsetWidth } = panel.current;
    const width = offsetWidth || 340;
    const wanted = document.documentElement.dir === 'rtl' ? field.right - width : field.left;
    style.left = `${Math.max(EDGE, Math.min(wanted, document.documentElement.clientWidth - width - EDGE))}px`;
    const below = window.innerHeight - field.bottom;
    if (below < PANEL_HEIGHT && field.top > below) {
      style.top = 'auto';
      style.bottom = `${Math.max(EDGE, Math.min(window.innerHeight - field.top + GAP, window.innerHeight - PANEL_HEIGHT - EDGE))}px`;
    } else {
      style.bottom = 'auto';
      style.top = `${Math.max(EDGE, Math.min(field.bottom + GAP, window.innerHeight - PANEL_HEIGHT - EDGE))}px`;
    }
  }

  useEffect(() => {
    if (!open) return;
    place();
    window.addEventListener('scroll', place, { passive: true, capture: true });
    window.addEventListener('resize', place);
    return () => {
      window.removeEventListener('scroll', place, { capture: true });
      window.removeEventListener('resize', place);
    };
  }, [open]);

  function focusDay(date: string) {
    panel.current?.querySelector<HTMLElement>(`[data-date="${date}"]`)?.focus({ preventScroll: true });
  }

  // Follows arrow-key movement, including into another month.
  useEffect(() => {
    if (!focusCursor.current) return;
    focusCursor.current = false;
    focusDay(cursor);
  }, [cursor]);

  function onBeforeToggle(event: ToggleEvent) {
    const opening = event.newState === 'open';
    if (opening) {
      const today = todayIso();
      const start = value || (initialMonth ? `${initialMonth}-01` : today);
      setCursor(start < today ? today : start);
      setHovered('');
    }
    setOpen(opening);
  }

  // Runs once the panel is visible; hidden elements cannot take focus.
  function onToggle(event: ToggleEvent) {
    if (event.newState !== 'open') return;
    place();
    focusDay(cursor);
  }

  function choose(date: string) {
    onChange(date);
    setInvalid(false);
    panel.current?.hidePopover();
    trigger.current?.focus();
  }

  const text = value ? formatDate(value, language) : t('date_pick');

  return (
    <div className="date-picker">
      <button
        ref={trigger}
        id={id}
        type="button"
        className={`input date-trigger${value ? '' : ' is-empty'}${invalid ? ' is-invalid' : ''}`}
        aria-label={`${label}: ${text}`}
        aria-haspopup="dialog"
        aria-describedby={invalid ? `${id}-error` : undefined}
        popoverTarget={panelId}
      >
        <Icon name="calendar" variant="regular" /> <span>{text}</span> <Icon name="chevron-down" />
      </button>
      {name && (
        // Takes part in the form's own validation; the visible field is the button above.
        <input
          className="date-value"
          name={name}
          value={value}
          required={required}
          onChange={() => {}}
          tabIndex={-1}
          aria-hidden="true"
          onInvalid={(event) => {
            event.preventDefault();
            setInvalid(true);
            const firstInvalid = event.currentTarget.form?.querySelector('input:invalid, select:invalid, textarea:invalid');
            if (firstInvalid === event.currentTarget) trigger.current?.focus();
          }}
        />
      )}
      {invalid && !value && <small className="date-error" id={`${id}-error`} role="alert">{t('date_required')}</small>}
      {nights > 0 && value && (
        <small className="field-hint">{t('date_return')}: {formatDate(addDays(value, nights), language)}</small>
      )}
      <div ref={panel} id={panelId} popover="auto" className="date-panel" role="dialog" aria-label={label} onBeforeToggle={onBeforeToggle} onToggle={onToggle}>
        {open && (
          <Calendar
            cursor={cursor}
            value={value}
            rangeStart={hovered || value}
            nights={nights}
            onMove={(date, focus) => {
              focusCursor.current = focus;
              setCursor(date);
            }}
            onHover={setHovered}
            onChoose={choose}
          />
        )}
      </div>
    </div>
  );
}

type CalendarProps = {
  cursor: string;
  value: string;
  rangeStart: string;
  nights: number;
  onMove: (date: string, focus: boolean) => void;
  onHover: (date: string) => void;
  onChoose: (date: string) => void;
};

function Calendar({ cursor, value, rangeStart, nights, onMove, onHover, onChoose }: CalendarProps) {
  const { language, t } = useLanguage();
  const today = todayIso();
  const last = addMonths(today, MONTHS_AHEAD);
  const month = cursor.slice(0, 7);
  const rangeEnd = rangeStart && nights > 0 ? addDays(rangeStart, nights) : rangeStart;
  const clamp = (date: string) => (date < today ? today : date > last ? last : date);

  function onKeyDown(event: KeyboardEvent) {
    const forward = language === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const back = language === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    const next: Record<string, () => string> = {
      [forward]: () => addDays(cursor, 1),
      [back]: () => addDays(cursor, -1),
      ArrowDown: () => addDays(cursor, 7),
      ArrowUp: () => addDays(cursor, -7),
      PageDown: () => addMonths(cursor, 1),
      PageUp: () => addMonths(cursor, -1),
    };
    if (!next[event.key]) return;
    event.preventDefault();
    onMove(clamp(next[event.key]()), true);
  }

  function dayClass(date: string) {
    const classes = ['date-day'];
    if (date === today) classes.push('is-today');
    if (rangeEnd > rangeStart && date >= rangeStart && date <= rangeEnd) classes.push('in-range');
    if (rangeStart && date === rangeStart) classes.push('is-start');
    if (rangeEnd > rangeStart && date === rangeEnd) classes.push('is-end');
    return classes.join(' ');
  }

  return (
    <>
      <div className="date-head">
        <button type="button" className="date-nav" aria-label={t('date_prev')} disabled={month <= today.slice(0, 7)} onClick={() => onMove(clamp(addMonths(cursor, -1)), false)}>
          <Icon name="chevron-left" />
        </button>
        <strong aria-live="polite">{formatMonth(month, language)}</strong>
        <button type="button" className="date-nav" aria-label={t('date_next')} disabled={month >= last.slice(0, 7)} onClick={() => onMove(clamp(addMonths(cursor, 1)), false)}>
          <Icon name="chevron-right" />
        </button>
      </div>
      <div className="date-grid date-weekdays" aria-hidden="true">
        {weekdayNames(language).map((name) => <span key={name}>{name}</span>)}
      </div>
      <div className="date-grid" onKeyDown={onKeyDown} onMouseLeave={() => onHover('')}>
        {calendarDays(month).map((date, i) =>
          date ? (
            <button
              key={date}
              type="button"
              data-date={date}
              className={dayClass(date)}
              disabled={date < today || date > last}
              tabIndex={date === cursor ? 0 : -1}
              aria-label={formatDate(date, language)}
              aria-pressed={date === value}
              aria-current={date === today ? 'date' : undefined}
              onMouseEnter={() => nights > 0 && onHover(date)}
              onClick={() => onChoose(date)}
            >
              <span>{Number(date.slice(8))}</span>
            </button>
          ) : (
            <span key={`blank-${i}`} />
          ),
        )}
      </div>
      <div className="date-foot">
        <span>
          {rangeStart && nights > 0
            ? `${formatDate(rangeStart, language, true)} – ${formatDate(rangeEnd, language, true)}`
            : t('date_pick')}
        </span>
        {value && <button type="button" onClick={() => onChoose('')}>{t('date_clear')}</button>}
      </div>
    </>
  );
}
