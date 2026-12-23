'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AccountControl } from '@/components/account/AccountControl';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/data/site';
import { useScrolledPast } from '@/hooks/use-browser-state';
import { useLanguage } from '@/hooks/use-preferences';
import { PackagesMenu } from './PackagesMenu';
import { TopBar } from './TopBar';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const scrolled = useScrolledPast(24);
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const className = [
    'site-header',
    isHome && 'site-header--overlay',
    scrolled && 'is-scrolled',
    menuOpen && 'menu-open',
  ].filter(Boolean).join(' ');

  return (
    <header className={className}>
      <TopBar />
      <div className="navbar">
        <div className="container nav-inner">
          <Link href="/" className="brand" aria-label={`${site.name}, home`}>
            <Image src="/images/brand/logo-color.png" alt="" className="logo-color" width={158} height={46} loading="eager" />
            <Image src="/images/brand/logo-white.png" alt="" className="logo-white" width={158} height={46} loading="eager" />
          </Link>
          <nav className="nav-links" id="navLinks" aria-label="Main">
            <Link href="/" className={isHome ? 'active' : undefined} aria-current={isHome ? 'page' : undefined} onClick={closeMenu}>
              {t('nav_home')}
            </Link>
            <PackagesMenu active={pathname.startsWith('/packages')} onNavigate={closeMenu} />
            <Link href="/#destinations" onClick={closeMenu}>{t('nav_dest')}</Link>
            <Link href="/#about" onClick={closeMenu}>{t('nav_about')}</Link>
            <a href="#contact" onClick={closeMenu}>{t('nav_contact')}</a>
          </nav>
          <div className="nav-actions">
            <button type="button" className="lang-btn" aria-label="Switch language" onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}>
              <Icon name="globe" /> <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>
            <AccountControl />
            <button
              type="button"
              className="burger"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="navLinks"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? 'xmark' : 'bars'} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
