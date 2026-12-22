'use client';

import { useEffect } from 'react';

/**
 * Fades in every `.reveal` element as it scrolls into view, including ones
 * added later by navigation or filtering. It marks elements with a data
 * attribute so that React re-rendering `className` cannot undo it.
 */
export function RevealObserver() {
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const visibility = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.visible = '';
          visibility.unobserve(entry.target);
        }
      },
      // Start just before the element scrolls in, so it is not blank when it arrives.
      { rootMargin: '0px 0px 200px 0px' },
    );

    const scan = () => {
      for (const element of document.querySelectorAll('.reveal:not([data-visible])')) {
        if (seen.has(element)) continue;
        seen.add(element);
        visibility.observe(element);
      }
    };

    scan();
    const additions = new MutationObserver(scan);
    additions.observe(document.body, { childList: true, subtree: true });
    return () => {
      additions.disconnect();
      visibility.disconnect();
    };
  }, []);

  return null;
}
