import Image from 'next/image';
import { InquiryButton } from '@/components/inquiry/InquiryButton';
import { Icon } from '@/components/ui/Icon';
import { T } from '@/components/ui/T';
import { whatsappUrl } from '@/data/site';

export function CustomTripBanner() {
  return (
    <section className="section section--tight-top" aria-label="Plan a custom trip">
      <div className="container">
        <div className="cta-band reveal">
          <Image src="/images/dest/desert.jpg" alt="" fill sizes="(max-width: 1300px) 100vw, 1240px" />
          <div>
            <span className="eyebrow"><T k="cta_tag" /></span>
            <h2><T k="cta_title" /></h2>
            <p><T k="cta_sub" /></p>
          </div>
          <div className="btn-row">
            <InquiryButton className="btn-gold btn-lg"><T k="send_inquiry" /></InquiryButton>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn btn-ghost-light btn-lg">
              <Icon name="whatsapp" variant="brands" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
