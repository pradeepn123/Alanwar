'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export type DetailTab = { id: string; label: string; content: ReactNode };

export function DetailTabs({ tabs }: { tabs: DetailTab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const panels = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  function select(id: string) {
    setActive(id);
    // When the tab bar is stuck to the top, bring the start of the new panel into view.
    if (panels.current && list.current && panels.current.getBoundingClientRect().top < list.current.getBoundingClientRect().bottom) {
      panels.current.scrollIntoView();
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (tabs.findIndex((tab) => tab.id === active) + step + tabs.length) % tabs.length;
    select(tabs[next].id);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  }

  return (
    <div className="detail-content">
      <div className="detail-tabs" role="tablist" aria-label="Package information" ref={list} onKeyDown={onKeyDown}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            className={`detail-tab${tab.id === active ? ' active' : ''}`}
            aria-selected={tab.id === active}
            aria-controls={`panel-${tab.id}`}
            tabIndex={tab.id === active ? 0 : -1}
            onClick={() => select(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div ref={panels} className="detail-panels">
        {tabs.map((tab) => (
          <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} className={`tab-panel${tab.id === active ? ' active' : ''}`}>
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
