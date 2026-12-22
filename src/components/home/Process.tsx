import { Icon } from '@/components/ui/Icon';
import { SectionHead } from '@/components/ui/SectionHead';
import { T } from '@/components/ui/T';
import { processSteps } from '@/data/home';

export function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <SectionHead eyebrow={<T k="pr_tag" />} title={<T k="pr_title" />} centered />
        <div className="process-grid">
          {processSteps.map((step, i) => (
            <div className={`process-card reveal reveal-d${i}`} key={step.title}>
              <span className="process-num">0{i + 1}</span>
              <span className="process-icon"><Icon name={step.icon} variant={step.variant} /></span>
              <h4><T k={step.title} /></h4>
              <p><T k={step.text} /></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
