import Image from 'next/image';
import type { ReactNode } from 'react';
import { Breadcrumb, type Crumb } from './Breadcrumb';

type PageBannerProps = { image: string; crumbs: Crumb[]; title: ReactNode; text: ReactNode; children?: ReactNode };

export function PageBanner({ image, crumbs, title, text, children }: PageBannerProps) {
  return (
    <section className="page-banner">
      <Image src={image} alt="" fill sizes="100vw" preload />
      <div className="container">
        <Breadcrumb crumbs={crumbs} />
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}
