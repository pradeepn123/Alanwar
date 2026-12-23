import { site, whatsappUrl } from '@/data/site';
import { Icon } from './Icon';
import { T } from './T';

export function HelpCard() {
  return (
    <div className="help-card">
      <h4><T k="help_title" /></h4>
      <p>{site.legalName}</p>
      <ul>
        <li><a href={`mailto:${site.email}`}><Icon name="envelope" variant="regular" />{site.email}</a></li>
        <li><a href={whatsappUrl()} target="_blank" rel="noopener"><Icon name="whatsapp" variant="brands" /><bdi>{site.phone}</bdi></a></li>
        <li><Icon name="location-dot" /><T k="country" /></li>
      </ul>
    </div>
  );
}
