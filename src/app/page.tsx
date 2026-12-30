
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { CategoryShowcase } from '@/components/CategoryShowcase';
import { getFeaturedProducts } from '@/data/products';
import Hero from "@/components/hero"
import TickerStrip from '@/components/ticker-strip';
import { Suspense } from 'react';
export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* Editorial Hero */}

      <Hero />
      {/* Monochromatic Ticker Strip */}
      <TickerStrip />

      {/* Featured Products */}
      <Suspense>

        <FeaturedProducts products={featuredProducts} />
      </Suspense>

      {/* Store Categories */}
      <Suspense>

      <CategoryShowcase />
      </Suspense>

      {/* Dark Collection Editorial Band */}

    </div>
  );
}
