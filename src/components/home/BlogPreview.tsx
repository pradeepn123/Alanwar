import Image from 'next/image';
import { SectionHead } from '@/components/ui/SectionHead';
import { T } from '@/components/ui/T';
import { TextLink } from '@/components/ui/TextLink';
import { blogPosts } from '@/data/home';

export function BlogPreview() {
  return (
    <section className="section" id="blog">
      <div className="container">
        <SectionHead
          eyebrow={<T k="bl_tag" />}
          title={<T k="bl_title" />}
          action={<TextLink href="/packages"><T k="explore_pkgs" /></TextLink>}
        />
        <div className="blog-grid">
          {blogPosts.map((post, i) => (
            <article className={`blog-card reveal reveal-d${i}`} key={post.title}>
              <div className="blog-media">
                <Image src={post.image} alt={post.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px" />
              </div>
              <div className="blog-body">
                <div className="blog-meta"><span className="blog-cat">{post.category}</span><span>{post.minutes} min read</span></div>
                <h3>{post.title}</h3>
                <TextLink href={post.href}><T k="read_more" /></TextLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
