import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { Icon } from './Icon';
import { T } from './T';

export type Crumb = { label: ReactNode; href?: string };

export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link href="/"><T k="nav_home" /></Link>
      {crumbs.map((crumb, i) => (
        <Fragment key={i}>
          <Icon name="chevron-right" />
          {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}
