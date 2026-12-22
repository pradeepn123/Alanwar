'use client';

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';

type PopoverFieldProps = {
  label: string;
  value: string;
  icon: string;
  iconVariant?: 'solid' | 'regular';
  /** Panel content. Call `close` once the visitor has finished choosing. */
  children: (close: () => void) => ReactNode;
};

/** A search panel field that shows its value and opens a small panel to change it. */
export function PopoverField({ label, value, icon, iconVariant, children }: PopoverFieldProps) {
  const [open, setOpen] = useState(false);
  const field = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const triggerId = `${id}-trigger`;

  useEffect(() => {
    if (!open) return;
    panel.current?.scrollIntoView({ block: 'nearest' });
    const onPointerDown = (event: PointerEvent) => {
      if (!field.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  function close() {
    setOpen(false);
    document.getElementById(triggerId)?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) close();
  }

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <div className="hs-field" ref={field} onKeyDown={onKeyDown} onBlur={onBlur}>
      <Icon name={icon} variant={iconVariant} />
      <div>
        <button
          id={triggerId}
          type="button"
          className="hs-trigger"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          onClick={() => setOpen(!open)}
        >
          <span className="hs-label">{label}</span>
          <span className="hs-value">{value}</span>
        </button>
        {open && (
          <div className="search-panel search-panel--sm" id={id} ref={panel} role="dialog" aria-label={label}>
            {children(close)}
          </div>
        )}
      </div>
      <Icon name="chevron-down" className="hs-chevron" />
    </div>
  );
}
