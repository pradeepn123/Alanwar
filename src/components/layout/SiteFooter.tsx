import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { T } from '@/components/ui/T';
import { policies } from '@/data/policies';
import { site, whatsappUrl } from '@/data/site';

export function SiteFooter() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <Image src="/images/brand/logo-white.png" alt={site.name} width={178} height={52} />
          </Link>
          <p><T k="footer_about" /></p>
          <div className="socials">
            {site.socials.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label}><Icon name={social.icon} variant="brands" /></a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h5><T k="company" /></h5>
          <ul>
            <li><Link href="/packages"><T k="holiday_pkgs" /></Link></li>
            <li><Link href="/#destinations"><T k="nav_dest" /></Link></li>
            <li><Link href="/#about"><T k="nav_about" /></Link></li>
            <li><Link href="/#blog"><T k="travel_blog" /></Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5><T k="policies" /></h5>
          <ul>
            {policies.map((policy) => (
              <li key={policy.slug}><Link href={`/policies/${policy.slug}`}>{policy.navLabel}</Link></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h5><T k="nav_contact" /></h5>
          <ul className="footer-contact">
            <li><Icon name="whatsapp" variant="brands" /><a href={whatsappUrl()} target="_blank" rel="noopener"><bdi>{site.phone}</bdi></a></li>
            <li><Icon name="envelope" variant="regular" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Icon name="location-dot" /><span><T k="country" /></span></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} {site.name}. <T k="rights" /></p>
        <a href="#top" className="text-link"><span><T k="back_top" /></span> <Icon name="arrow-up" /></a>
      </div>
    </footer>
  );
}
