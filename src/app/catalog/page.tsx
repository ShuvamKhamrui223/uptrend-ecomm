import type { Metadata } from 'next';
import { CatalogClient } from '@/components/CatalogClient';

export const metadata: Metadata = {
  title: 'Catalog & Product Filter',
  description:
    'Filter live floor stock by brand, price, size, material, and availability for same-day pickup.',
};

interface CatalogPageProps {
  searchParams: Promise<{ category?: string }>;
}

/**
 * Next.js 16 Server Component using async searchParams Promise API.
 */
export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const { category } = await searchParams;
  return <CatalogClient initialCategory={category} />;
}
