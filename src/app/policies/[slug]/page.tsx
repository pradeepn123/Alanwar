import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { PageBanner } from '@/components/ui/PageBanner';
import { T } from '@/components/ui/T';
import { policies } from '@/data/policies';
import { site, whatsappUrl } from '@/data/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/policies/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const policy = policies.find((p) => p.slug === slug);
  return policy ? { title: policy.title, description: `${policy.title} of ${site.name}.` } : {};
}

export default async function PolicyPage({ params }: PageProps<'/policies/[slug]'>) {
  const { slug } = await params;
  const policy = policies.find((p) => p.slug === slug);
  if (!policy) notFound();

  return (
    <main>
      <PageBanner image="/images/banner/fort.jpg" crumbs={[{ label: policy.title }]} title={<T k="legal_title" />} text={<T k="legal_sub" />} />
      <div className="policy-page">
        <div className="container policy-layout">
          <aside className="policy-sidebar">
            <nav className="policy-nav" aria-label="Policies">
              {policies.map((item) => (
                <Link
                  key={item.slug}
                  href={`/policies/${item.slug}`}
                  className={`policy-nav-btn${item.slug === slug ? ' active' : ''}`}
                  aria-current={item.slug === slug ? 'page' : undefined}
                >
                  <Icon name={item.icon} /> {item.navLabel}
                </Link>
              ))}
            </nav>
            <div className="help-card">
              <h4>Need assistance?</h4>
              <p>{site.legalName}</p>
              <ul>
                <li><a href={`mailto:${site.email}`}><Icon name="envelope" variant="regular" />{site.email}</a></li>
                <li><a href={whatsappUrl()} target="_blank" rel="noopener"><Icon name="whatsapp" variant="brands" /><bdi>{site.phone}</bdi></a></li>
                <li><Icon name="location-dot" />Sultanate of Oman</li>
              </ul>
            </div>
          </aside>
          <article className="policy-card">
            <div className="policy-doc-header">
              <span className="eyebrow">{site.legalName}</span>
              <h2>{policy.title}</h2>
              <span className="policy-updated"><Icon name="calendar" variant="regular" /> Last Updated: {policy.updated}</span>
            </div>
            {policy.sections.map((section) => (
              <div className="policy-section" key={section.heading}>
                <h3>{section.heading}</h3>
                {section.text && <p>{section.text}</p>}
                {section.items && (
                  <ul>
                    {section.items.map((item) => <li key={item.term}><strong>{item.term}:</strong> {item.text}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
