import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { T } from '@/components/ui/T';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { companyValues } from '@/data/home';
import { site } from '@/data/site';

export function About() {
  return (
    <section className="section section--sand" id="about">
      <div className="container about-grid">
        <div className="about-visual reveal">
          <div className="about-main">
            <Image src="/images/brand/alanwar-muscat.jpg" alt="Alanwar Al Shmalyt in Muscat, Oman" fill sizes="(max-width: 1024px) 100vw, 580px" />
          </div>
          <div className="about-small">
            <Image src="/images/dest/muscat.jpg" alt="Sultan Qaboos Grand Mosque gardens, Muscat" fill sizes="280px" />
          </div>
          <div className="about-badge"><strong>12+</strong><span><T k="years" /></span></div>
        </div>
        <div className="about-copy reveal reveal-d1">
          <span className="eyebrow"><T k="ab_tag" /></span>
          <h2><T k="ab_title" /></h2>
          <p>
            {site.legalName}, a leading travel agency in the Sultanate of Oman, is dedicated to providing travellers with the
            best in quality and value holiday packages, flights, hotels, and visa assistance.
          </p>
          <p>
            Being one of the most trusted travel companies in Oman, we are committed to bringing travellers seamless private
            itineraries and top-notch 24/7 local support.
          </p>
          <div className="check-grid">
            {companyValues.map((value) => (
              <div className="check-item" key={value}><Icon name="check" /><span><T k={value} /></span></div>
            ))}
          </div>
          <div className="btn-row"><WhatsAppButton className="btn-outline" /></div>
        </div>
      </div>
    </section>
  );
}
