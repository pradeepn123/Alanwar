import Image from 'next/image';
import Link from 'next/link';
import { InquiryButton } from '@/components/inquiry/InquiryButton';
import { Icon } from '@/components/ui/Icon';
import { SectionHead } from '@/components/ui/SectionHead';
import { T } from '@/components/ui/T';
import { destinations } from '@/data/home';
import { countMatches, searchHref } from '@/lib/packages';

export function Destinations() {
  return (
    <section className="section section--sand" id="destinations">
      <div className="container">
        <SectionHead eyebrow={<T k="ds_tag" />} title={<T k="ds_title" />} text={<T k="ds_sub" />} />
        <div className="dest-grid">
          {destinations.map((destination, i) => {
            const count = countMatches(destination.query);
            const size = destination.size ? ` dest-tile--${destination.size}` : '';
            return (
              <Link key={destination.query} className={`dest-tile${size} reveal reveal-d${i % 3}`} href={searchHref(destination.query)}>
                <Image src={destination.image} alt="" fill sizes={destination.size ? '(max-width: 1024px) 100vw, 620px' : '(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 300px'} />
                <span className="dest-count">{count} {count === 1 ? 'package' : 'packages'}</span>
                <div className="dest-info">
                  <div><h3>{destination.name}</h3><p>{destination.tagline}</p></div>
                  <span className="dest-arrow"><Icon name="arrow-right" /></span>
                </div>
              </Link>
            );
          })}
          <div className="dest-tile dest-tile--wide dest-tile--cta reveal reveal-d2">
            <Icon name="wand-magic-sparkles" className="big" />
            <div>
              <h3><T k="custom_title" /></h3>
              <p><T k="custom_sub" /></p>
            </div>
            <InquiryButton className="btn-gold btn-sm"><T k="custom_btn" /> <Icon name="arrow-right" /></InquiryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
