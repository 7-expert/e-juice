import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct, getRelated, formatRs } from '../lib/catalog';
import { ProductImage } from '../components/ProductImage';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export const ProductPage: React.FC = () => {
  const { handle = '' } = useParams<{ handle: string }>();
  const product = getProduct(handle);
  const { addItem } = useCart();

  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0]);
  const [activeImg, setActiveImg] = useState(product?.images[0] || '');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]);
      setActiveImg(product.images[0]);
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product || !selectedVariant) {
    return (
      <main className="py-24 text-center">
        <h1 className="font-head text-3xl mb-4">Product not found</h1>
        <Link to="/collections/all" className="text-red underline">
          Back to catalog
        </Link>
      </main>
    );
  }

  const related = getRelated(product.handle, 4);

  return (
    <main className="py-12 pb-24">
      <div className="max-w-site mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-hairline">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="border border-hairline rounded-card overflow-hidden">
              <ProductImage src={activeImg} alt={product.title} priority />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImg(img)}
                  className={`w-20 border rounded-btn overflow-hidden ${
                    activeImg === img ? 'border-red' : 'border-hairline'
                  }`}
                >
                  <ProductImage src={img} alt="" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.14em] text-muted mb-2">
              {product.vendor}
            </p>
            <h1 className="font-head text-3xl md:text-5xl text-text tracking-[-0.02em] mb-3">
              {product.title}
            </h1>
            <p className="text-2xl font-bold text-red tabular-nums mb-6">
              {formatRs(selectedVariant.price)}
            </p>

            {/* Strength / Variant selector */}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.12em] text-muted mb-2">
                Select Option
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`min-h-[44px] px-4 text-xs font-semibold border rounded-btn transition-colors ${
                      selectedVariant.id === v.id
                        ? 'border-red bg-bone text-red'
                        : 'border-hairline text-muted hover:text-text'
                    }`}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => addItem(product, selectedVariant, 1)}
              className="w-full min-h-[44px] bg-red hover:bg-red-hover text-paper text-sm font-semibold rounded-btn transition-colors mb-8"
            >
              Add to Cart &middot; {formatRs(selectedVariant.price)}
            </button>

            {/* Spec Table */}
            <div className="border-t border-hairline pt-6">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted mb-3">
                Specifications
              </h2>
              <dl className="divide-y divide-hairline text-sm tabular-nums">
                <div className="py-2.5 flex justify-between">
                  <dt className="text-muted">Ohms</dt>
                  <dd className="font-semibold">{product.metafields.ohms}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-muted">Wattage</dt>
                  <dd className="font-semibold">{product.metafields.wattage}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-muted">Capacity</dt>
                  <dd className="font-semibold">{product.metafields.capacity}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-muted">Coil Material</dt>
                  <dd className="font-semibold">{product.metafields.coilMaterial}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Related */}
        <section className="pt-12">
          <h2 className="font-head text-2xl md:text-3xl mb-6">Pairs well with</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
