import { About } from '@/components/home/About';
import { BlogPreview } from '@/components/home/BlogPreview';
import { Destinations } from '@/components/home/Destinations';
import { FeaturedPackages } from '@/components/home/FeaturedPackages';
import { Hero } from '@/components/home/Hero';
import { Process } from '@/components/home/Process';
import { TrustStrip } from '@/components/home/TrustStrip';
import { CustomTripBanner } from '@/components/packages/CustomTripBanner';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <FeaturedPackages />
      <Destinations />
      <Process />
      <About />
      <BlogPreview />
      <CustomTripBanner />
    </main>
  );
}
