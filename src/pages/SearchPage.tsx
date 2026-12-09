import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchProducts } from '../lib/catalog';
import { ProductCard } from '../components/ProductCard';

export const SearchPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const results = searchProducts(query);

  return (
    <main className="py-12">
      <div className="max-w-site mx-auto px-6">
        <h1 className="font-head text-4xl mb-6">Search</h1>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setParams({ q: e.target.value });
          }}
          placeholder="Search pod kits, flavors, coils..."
          className="w-full max-w-lg min-h-[44px] px-4 mb-8 bg-paper border border-hairline rounded-input text-sm"
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {results.map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </div>
      </div>
    </main>
  );
};
