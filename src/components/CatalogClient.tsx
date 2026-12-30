'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CheckCircle2, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { useReservation } from '@/context/ReservationContext';
import {
  FILTER_BRANDS,
  FILTER_CATEGORIES,
  FILTER_MATERIALS,
  FILTER_SIZES,
  PRODUCTS,
  STORE_INFO,
} from '@/data/products';
import type { AvailabilityStatus, ProductCategory } from '@/types/store';

interface CatalogClientProps {
  initialCategory?: string;
}

export function CatalogClient({ initialCategory }: CatalogClientProps) {
  const { addItem } = useReservation();

  const validInitialCategory = FILTER_CATEGORIES.find(
    (c) => c.toLowerCase() === initialCategory?.toLowerCase(),
  );

  const [availability, setAvailability] = useState<Set<AvailabilityStatus>>(new Set());
  const [categories, setCategories] = useState<Set<ProductCategory>>(
    validInitialCategory ? new Set([validInitialCategory]) : new Set(),
  );
  const [brands, setBrands] = useState<Set<string>>(new Set());
  const [sizes, setSizes] = useState<Set<string>>(new Set());
  const [materials, setMaterials] = useState<Set<string>>(new Set());
  const [maxPrice, setMaxPrice] = useState<number>(300);
  const [sort, setSort] = useState<string>('featured');

  function toggleValue<T>(setter: React.Dispatch<React.SetStateAction<Set<T>>>, value: T) {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });
  }

  function clearAll() {
    setAvailability(new Set());
    setCategories(new Set());
    setBrands(new Set());
    setSizes(new Set());
    setMaterials(new Set());
    setMaxPrice(300);
    setSort('featured');
  }

  const filteredProducts = useMemo(() => {
    const result = PRODUCTS.filter((item) => {
      if (availability.size > 0 && !availability.has(item.availability)) return false;
      if (categories.size > 0 && !categories.has(item.category)) return false;
      if (brands.size > 0 && !brands.has(item.brand)) return false;
      if (materials.size > 0 && !materials.has(item.material)) return false;
      if (item.price > maxPrice) return false;
      if (sizes.size > 0 && !item.sizes.some((s) => sizes.has(s))) return false;
      return true;
    });

    if (sort === 'price-asc') return [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...result].sort((a, b) => b.price - a.price);
    if (sort === 'stock-desc') return [...result].sort((a, b) => b.stock - a.stock);
    return result;
  }, [availability, categories, brands, materials, maxPrice, sizes, sort]);

  const brandCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of PRODUCTS) {
      map[p.brand] = (map[p.brand] ?? 0) + 1;
    }
    return map;
  }, []);

  const inStockCount = PRODUCTS.filter((p) => p.availability === 'in-stock').length;
  const lowStockCount = PRODUCTS.filter((p) => p.availability === 'low-stock').length;

  const activeChips: Array<{ key: string; label: string; onRemove: () => void }> = [];
  categories.forEach((c) =>
    activeChips.push({
      key: `cat-${c}`,
      label: c,
      onRemove: () => toggleValue(setCategories, c),
    }),
  );
  brands.forEach((b) =>
    activeChips.push({
      key: `brand-${b}`,
      label: b,
      onRemove: () => toggleValue(setBrands, b),
    }),
  );
  sizes.forEach((s) =>
    activeChips.push({
      key: `size-${s}`,
      label: `Size: ${s}`,
      onRemove: () => toggleValue(setSizes, s),
    }),
  );
  materials.forEach((m) =>
    activeChips.push({
      key: `mat-${m}`,
      label: m,
      onRemove: () => toggleValue(setMaterials, m),
    }),
  );
  availability.forEach((a) =>
    activeChips.push({
      key: `avail-${a}`,
      label: a === 'in-stock' ? 'In Stock Today' : 'Low Stock',
      onRemove: () => toggleValue(setAvailability, a),
    }),
  );
  if (maxPrice < 300) {
    activeChips.push({
      key: 'price',
      label: `Under $${maxPrice}`,
      onRemove: () => setMaxPrice(300),
    });
  }

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-10">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-light-outline-variant">
        <div>
          <p className="font-mono text-xs tracking-wider uppercase text-light-on-surface-variant mb-2">
            01 / IN-STORE INVENTORY · {STORE_INFO.address.toUpperCase()}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-light-primary">
            Browse &amp; Filter Catalog
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-2 max-w-xl">
            Filter live floor stock by brand, price, size, material, and availability. Reserve up
            to 10 items for a 24-hour hold and pay on the spot at pickup.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-xs font-medium text-light-on-surface">
            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
            No Online Payment
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-xs font-medium text-light-on-surface">
            <ShoppingBag className="w-3.5 h-3.5" />
            Max 10 Items / Hold
          </span>
        </div>
      </div>

      {/* Main Grid: Products + Right Filter Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
        <div className="lg:col-span-9 flex flex-col gap-6 order-2 lg:order-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono font-semibold text-light-primary tabular-nums">
                SHOWING {filteredProducts.length} OF {PRODUCTS.length} ITEMS
              </span>
              <span className="text-light-outline-variant">|</span>
              <span className="text-light-on-surface-variant">Ready for same-day pickup</span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-xs text-light-on-surface-variant">
                Sort by
              </label>
              <select
                id="catalog-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-4 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-xs font-medium text-light-on-surface outline-none focus:border-light-primary"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="stock-desc">Highest In-Store Stock</option>
              </select>
            </div>
          </div>

          {/* Active Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-light-on-surface-variant mr-1">Active:</span>
            {activeChips.length === 0 ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container border border-light-outline-variant text-xs font-medium text-light-on-surface">
                All In-Store Items
              </span>
            ) : (
              activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container border border-light-outline-variant text-xs font-medium text-light-on-surface hover:border-light-primary"
                >
                  <span>{chip.label}</span>
                  <X className="w-3 h-3" />
                </button>
              ))
            )}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-14 text-center flex flex-col items-center gap-4">
              <p className="font-display text-xl font-bold text-light-primary">
                No in-store items match these filters.
              </p>
              <p className="text-sm text-light-on-surface-variant max-w-md">
                Try clearing a brand, size, or price cap to view all stocked pieces ready for
                pickup today.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((item) => {
                const isLow = item.availability === 'low-stock';
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden flex flex-col justify-between hover:border-light-outline transition-colors"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative block aspect-[4/5] bg-light-surface-container overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 border border-light-outline-variant font-mono text-[11px] font-medium text-light-on-surface tabular-nums">
                        <span
                          className={`w-2 h-2 rounded-full ${isLow ? 'bg-warning' : 'bg-success'}`}
                          aria-hidden="true"
                        />
                        {isLow ? `Low Stock · ${item.stock}` : `In Stock · ${item.stock}`}
                      </span>
                    </Link>

                    <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-start justify-between gap-2 text-[11px]">
                          <span className="font-mono uppercase tracking-wider text-light-on-surface-variant">
                            {item.brand}
                          </span>
                          <span className="text-light-on-surface-variant text-right">
                            {item.material}
                          </span>
                        </div>
                        <Link
                          href={`/products/${item.slug}`}
                          className="text-base font-semibold text-light-on-surface hover:underline leading-snug"
                        >
                          {item.name}
                        </Link>
                        <p className="font-mono text-[11px] text-light-on-surface-variant">
                          Sizes: {item.sizes.join(' · ')}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                        <span className="font-mono text-base font-semibold text-light-on-surface tabular-nums">
                          ${item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => addItem(item, item.defaultSize, true)}
                          className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
                        >
                          Reserve
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky Filter Panel */}
        <aside className="lg:col-span-3 lg:sticky lg:top-20 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-6 order-1 lg:order-2">
          <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-light-primary" />
              <h2 className="font-display text-lg font-bold text-light-primary">Filters</h2>
            </div>
            <button
              type="button"
              onClick={clearAll}
              className="text-xs text-light-on-surface-variant underline hover:text-light-primary"
            >
              Clear All
            </button>
          </div>

          {/* Availability */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-light-primary">Availability</p>
            <label className="flex items-center justify-between text-xs text-light-on-surface cursor-pointer">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={availability.has('in-stock')}
                  onChange={() => toggleValue(setAvailability, 'in-stock')}
                  className="rounded border-light-outline accent-black"
                />
                In Stock Today
              </span>
              <span className="font-mono text-light-on-surface-variant tabular-nums">
                {inStockCount}
              </span>
            </label>
            <label className="flex items-center justify-between text-xs text-light-on-surface cursor-pointer">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={availability.has('low-stock')}
                  onChange={() => toggleValue(setAvailability, 'low-stock')}
                  className="rounded border-light-outline accent-black"
                />
                Low Stock (1–2 left)
              </span>
              <span className="font-mono text-light-on-surface-variant tabular-nums">
                {lowStockCount}
              </span>
            </label>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-light-primary">Category</p>
            <div className="flex flex-wrap gap-1.5">
              {FILTER_CATEGORIES.map((cat) => {
                const active = categories.has(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleValue(setCategories, cat)}
                    className={`px-3 py-1 rounded-full border text-xs font-medium transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brand */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-light-primary">Brand</p>
            {FILTER_BRANDS.map((brand) => (
              <label
                key={brand}
                className="flex items-center justify-between text-xs text-light-on-surface cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={brands.has(brand)}
                    onChange={() => toggleValue(setBrands, brand)}
                    className="rounded border-light-outline accent-black"
                  />
                  {brand}
                </span>
                <span className="font-mono text-light-on-surface-variant tabular-nums">
                  {brandCounts[brand] ?? 0}
                </span>
              </label>
            ))}
          </div>

          {/* Max Price */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="max-price-slider" className="font-semibold text-light-primary">
                Max Price
              </label>
              <span className="font-mono font-semibold tabular-nums">${maxPrice}</span>
            </div>
            <input
              id="max-price-slider"
              type="range"
              min={50}
              max={300}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="nw-range"
            />
            <div className="flex items-center justify-between font-mono text-[10px] text-light-on-surface-variant tabular-nums">
              <span>$50</span>
              <span>$175</span>
              <span>$300</span>
            </div>
          </div>

          {/* Size */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-light-primary">Size</p>
            <div className="grid grid-cols-3 gap-1.5">
              {FILTER_SIZES.map((sz) => {
                const active = sizes.has(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleValue(setSizes, sz)}
                    className={`py-1.5 rounded-full border text-xs font-mono font-medium transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Material */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-light-primary">Material</p>
            {FILTER_MATERIALS.map((mat) => (
              <label
                key={mat}
                className="flex items-center gap-2 text-xs text-light-on-surface cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={materials.has(mat)}
                  onChange={() => toggleValue(setMaterials, mat)}
                  className="rounded border-light-outline accent-black"
                />
                {mat}
              </label>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
