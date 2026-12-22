import { PackageBrowser } from '@/components/packages/PackageBrowser';
import { SectionHead } from '@/components/ui/SectionHead';
import { T } from '@/components/ui/T';
import { TextLink } from '@/components/ui/TextLink';
import { packages } from '@/data/packages';

export function FeaturedPackages() {
  return (
    <section className="section" id="packages">
      <div className="container">
        <SectionHead
          eyebrow={<T k="pk_tag" />}
          title={<T k="pk_title" />}
          text={<T k="pk_sub" />}
          action={<TextLink href="/packages"><T k="view_all" /></TextLink>}
        />
        <PackageBrowser packages={packages} cardFooter="itinerary" />
      </div>
    </section>
  );
}
