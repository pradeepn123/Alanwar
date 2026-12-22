'use client';

import { Icon } from '@/components/ui/Icon';
import { useWishlist } from '@/hooks/use-preferences';

export function WishlistButton({ slug, className }: { slug: string; className: string }) {
  const { saved, toggle } = useWishlist(slug);
  return (
    <button type="button" className={`${className}${saved ? ' saved' : ''}`} aria-label="Save to wishlist" aria-pressed={saved} onClick={toggle}>
      <Icon name="heart" variant={saved ? 'solid' : 'regular'} />
    </button>
  );
}
