import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { getCollection } from '../lib/catalog';
import { ProductCard } from '../components/ProductCard';

export const CollectionPage: React.FC = () => {
  const { handle = 'all' } = useParams<{ handle: string }>();
  const { collection, products } = getCollection(handle);

  const [selectedVendor, setSelectedVendor] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const vendors = useMemo(
    () => ['all', ...Array.from(new Set(products.map((p) => p.vendor)))],
    [products]
  );

  const filtered = useMemo(() => {
    const list =
      selectedVendor === 'all'
        ? [...products]
        : products.filter((p) => p.vendor === selectedVendor);
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.variants[0].price - a.variants[0].price);
    }
    return list;
  }, [products, selectedVendor, sortBy]);

  return (
    <main className="py-12">
      <div className="max-w-site mx-auto px-6">
        <div className="border-b border-hairline pb-6 mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-head text-4xl md:text-5xl text-text tracking-[-0.02em]">
              {collection.title}
            </h1>
            <p className="text-sm text-muted mt-2">{filtered.length} products</p>
          </div>
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="min-h-[44px] px-3 bg-paper border border-hairline rounded-input text-sm"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sticky filter rail */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24 p-5 bg-paper border border-hairline rounded-card">
              <p className="text-xs uppercase tracking-[0.14em] text-muted mb-3">
                Brand
              </p>
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {vendors.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVendor(v)}
                    className={`min-h-[36px] px-3 text-left text-xs font-semibold rounded-btn border transition-colors ${
                      selectedVendor === v
                        ? 'bg-ink text-paper border-ink'
                        : 'border-hairline text-muted hover:text-text'
                    }`}
                  >
                    {v === 'all' ? 'All Brands' : v}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* 2-up mobile grid */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="p-12 border border-hairline rounded-card text-center">
                <p className="text-sm text-muted">No products match this filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {filtered.map((p) => (
                  <ProductCard key={p.handle} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
