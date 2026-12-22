import { Icon } from '@/components/ui/Icon';
import { T } from '@/components/ui/T';
import { trustPoints } from '@/data/home';

export function TrustStrip() {
  return (
    <section className="trust" aria-label="Why travel with us">
      <div className="container">
        <div className="trust-card">
          {trustPoints.map((point) => (
            <div className="trust-item" key={point.title}>
              <span className="trust-icon"><Icon name={point.icon} /></span>
              <div><strong><T k={point.title} /></strong><span><T k={point.text} /></span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
