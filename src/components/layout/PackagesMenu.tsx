'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { megaMenu } from '@/data/navigation';
import { packages } from '@/data/packages';
import { useLanguage } from '@/hooks/use-preferences';
import { packageHref } from '@/lib/packages';

export function PackagesMenu({ active, onNavigate }: { active: boolean; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const navigate = () => {
    setOpen(false);
    onNavigate();
  };

  return (
    <div className={`nav-dropdown${open ? ' open' : ''}`} ref={ref}>
      <button
        type="button"
        className={`nav-dropdown-toggle${active ? ' active' : ''}`}
        aria-expanded={open}
        aria-controls="packagesMegaMenu"
        onClick={() => setOpen(!open)}
      >
        {t('nav_packages')} <Icon name="chevron-down" />
      </button>
      <div className="mega-menu" id="packagesMegaMenu">
        <div className="mega-menu-grid">
          {megaMenu.map((column) => (
            <div className="mega-col" key={column.heading}>
              <h4>{column.heading}</h4>
              {column.links.map((link) => (
                <Link key={link.slug} href={packageHref(link.slug)} onClick={navigate}>{link.label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mega-menu-foot">
          <Link href="/packages" onClick={navigate}>
            View all {packages.length} holiday packages <Icon name="arrow-right" />
          </Link>
        </div>
      </div>
    </div>
  );
}
