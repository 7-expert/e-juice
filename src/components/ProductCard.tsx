import React from 'react';
import { Link } from 'react-router-dom';
import { formatRs, type Product } from '../lib/catalog';
import { ProductImage } from './ProductImage';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const variant = product.variants[0];
  const onSale = Boolean(variant.compareAtPrice && variant.compareAtPrice > variant.price);
  const discount =
    onSale && variant.compareAtPrice
      ? Math.round(((variant.compareAtPrice - variant.price) / variant.compareAtPrice) * 100)
      : 0;

  return (
    <article className="group bg-paper border border-hairline hover:border-red hover:-translate-y-[2px] hover:shadow-[0_12px_20px_-10px_rgba(15,15,16,0.14)] transition-all duration-200 rounded-card overflow-hidden flex flex-col">
      <Link to={`/products/${product.handle}`} className="relative block">
        <ProductImage src={product.images[0]} alt={product.title} />
        {onSale && (
          <span className="absolute top-2.5 left-2.5 bg-red text-paper text-[11px] font-bold px-2 py-0.5 rounded-[4px] tabular-nums">
            &minus;{discount}%
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-2.5 translate-y-full group-hover:translate-y-0 focus-within:translate-y-0 transition-transform duration-200 bg-paper/95 border-t border-hairline">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addItem(product, variant, 1);
            }}
            className="w-full min-h-[44px] bg-red hover:bg-red-hover text-paper text-xs font-semibold rounded-btn transition-colors"
          >
            Quick Add &middot; {formatRs(variant.price)}
          </button>
        </div>
      </Link>

      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">
            {product.vendor}
          </p>
          <Link
            to={`/products/${product.handle}`}
            className="mt-1 block text-sm font-semibold text-text hover:text-red transition-colors leading-snug"
          >
            {product.title}
          </Link>
        </div>

        <div className="pt-2 border-t border-hairline flex items-baseline gap-2 tabular-nums">
          <span className="text-sm font-bold text-red">{formatRs(variant.price)}</span>
          {onSale && variant.compareAtPrice && (
            <s className="text-xs text-muted">{formatRs(variant.compareAtPrice)}</s>
          )}
        </div>
      </div>
    </article>
  );
};
