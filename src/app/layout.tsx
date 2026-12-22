import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/solid.min.css';
import '@fortawesome/fontawesome-free/css/regular.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';
import './globals.css';

import type { Metadata, Viewport } from 'next';
import { Cairo, DM_Serif_Display, Plus_Jakarta_Sans } from 'next/font/google';
import { InquiryProvider } from '@/components/inquiry/InquiryProvider';
import { LanguageSync } from '@/components/layout/LanguageSync';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { Icon } from '@/components/ui/Icon';
import { RevealObserver } from '@/components/ui/RevealObserver';
import { site, whatsappUrl } from '@/data/site';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' });
const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-dm-serif' });
const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo', preload: false });

export const metadata: Metadata = {
  title: { default: `${site.name} — Holiday Packages from Oman`, template: `%s — ${site.name}` },
  description:
    'Curated holiday packages from Oman with flights, 4 and 5 star hotels, airport transfers and guided tours.',
};

export const viewport: Viewport = { themeColor: '#0e3b4a' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${dmSerif.variable} ${cairo.variable}`}
    >
      {/* Browser extensions such as ColorZilla add attributes to <body> before React loads. */}
      <body id="top" suppressHydrationWarning>
        <LanguageSync />
        <RevealObserver />
        <InquiryProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </InquiryProvider>
        <a href={whatsappUrl()} className="wa-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <Icon name="whatsapp" variant="brands" />
        </a>
      </body>
    </html>
  );
}
