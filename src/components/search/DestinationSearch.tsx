'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { useLanguage } from '@/hooks/use-preferences';
import { searchDestinations, type SearchOption } from '@/lib/destinations';
import { packageHref } from '@/lib/packages';

type DestinationSearchProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

/**
 * Text field with a dropdown of cities and regions (ARIA combobox pattern).
 * The dropdown is positioned against the nearest positioned ancestor.
 */
export function DestinationSearch({ id, value, onChange, placeholder }: DestinationSearchProps) {
  const [open, setOpen] = useState(false);
  // Reopening the field lists every place; only typing narrows the list.
  const [filtering, setFiltering] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const listId = useId();
  const router = useRouter();
  const { language, t } = useLanguage();

  const groups = open ? searchDestinations(filtering ? value : '', language, t('nav_packages')) : [];
  const options = groups.flatMap((group) => group.options);
  const active = options[activeIndex];
  const optionId = (option: SearchOption) => `${listId}-${option.id}`;

  useEffect(() => {
    if (open) panel.current?.scrollIntoView({ block: 'nearest' });
  }, [open]);

  function show() {
    if (open) return;
    setFiltering(false);
    setActiveIndex(-1);
    setOpen(true);
  }

  function type(text: string) {
    onChange(text);
    setFiltering(true);
    setActiveIndex(-1);
    setOpen(true);
  }

  function select(option: SearchOption) {
    setOpen(false);
    if (option.kind === 'package') router.push(packageHref(option.slug));
    else onChange(option.label);
  }

  function moveTo(index: number) {
    setActiveIndex(index);
    document.getElementById(optionId(options[index]))?.scrollIntoView({ block: 'nearest' });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) show();
      else if (options.length > 0) {
        const step = event.key === 'ArrowDown' ? 1 : -1;
        const from = activeIndex === -1 && step === -1 ? 0 : activeIndex;
        moveTo((from + step + options.length) % options.length);
      }
    } else if (event.key === 'Enter' && open) {
      if (active) {
        event.preventDefault();
        select(active);
      } else setOpen(false);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <div className="dest-search" onBlur={onBlur}>
      <input
        ref={input}
        id={id}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={active && optionId(active)}
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={(event) => type(event.target.value)}
        onFocus={show}
        onClick={show}
        onKeyDown={onKeyDown}
      />
      {value && (
        <button
          type="button"
          className="dest-search-clear"
          aria-label={t('search_clear')}
          onClick={() => {
            type('');
            input.current?.focus();
          }}
        >
          <Icon name="xmark" />
        </button>
      )}
      {open && (
        // Keeps focus in the field while the list is clicked or scrolled.
        <div className="search-panel" ref={panel} onMouseDown={(event) => event.preventDefault()}>
          <div role="listbox" id={listId} aria-label={t('nav_dest')}>
            {groups.map((group, i) => (
              <div role="group" aria-labelledby={`${listId}-group-${i}`} className="dest-group" key={group.label}>
                <div className="dest-group-title" id={`${listId}-group-${i}`}>{group.label}</div>
                {group.options.map((option) => (
                  <div
                    key={option.id}
                    id={optionId(option)}
                    role="option"
                    aria-selected={option === active}
                    className={`dest-option dest-option--${option.kind}${option.label === value ? ' is-chosen' : ''}`}
                    onMouseMove={() => setActiveIndex(options.indexOf(option))}
                    onClick={() => select(option)}
                  >
                    <span className="dest-option-icon"><Icon name={option.icon} /></span>
                    <span className="dest-option-text"><strong>{option.label}</strong><small>{option.detail}</small></span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {options.length === 0 && (
            <p className="dest-empty" role="status"><strong>{t('search_none')}</strong>{t('search_none_hint')}</p>
          )}
        </div>
      )}
    </div>
  );
}
