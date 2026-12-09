import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatRs } from '../lib/catalog';
import { ProductImage } from '../components/ProductImage';

export const CartPage: React.FC = () => {
  const { items, subtotal, updateQuantity, removeItem, showToast } = useCart();

  return (
    <main className="py-12">
      <div className="max-w-site mx-auto px-6">
        <h1 className="font-head text-4xl md:text-5xl mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="p-12 border border-hairline rounded-card text-center">
            <p className="text-muted mb-4">Your cart is currently empty.</p>
            <Link
              to="/collections/all"
              className="min-h-[44px] px-6 bg-red text-paper text-sm font-semibold rounded-btn inline-flex items-center"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 divide-y divide-hairline border-t border-b border-hairline">
              {items.map((item) => (
                <div key={item.variant.id} className="py-5 flex gap-4 items-center">
                  <div className="w-20 shrink-0 border border-hairline rounded-btn overflow-hidden">
                    <ProductImage src={item.product.images[0]} alt={item.product.title} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.product.handle}`}
                      className="font-semibold text-sm hover:text-red block truncate"
                    >
                      {item.product.title}
                    </Link>
                    <p className="text-xs text-muted">{item.variant.title}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center border border-hairline rounded-input">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variant.id, -1)}
                          className="w-8 h-8 text-sm"
                        >
                          &minus;
                        </button>
                        <span className="w-8 text-center text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variant.id, 1)}
                          className="w-8 h-8 text-sm"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variant.id)}
                        className="text-xs text-muted underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <span className="font-bold text-sm text-red tabular-nums">
                    {formatRs(item.variant.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 p-6 bg-bone border border-hairline rounded-card self-start">
              <div className="flex justify-between items-baseline mb-4">
                <span className="text-sm text-muted">Subtotal</span>
                <span className="text-xl font-bold text-red tabular-nums">
                  {formatRs(subtotal)}
                </span>
              </div>
              <p className="text-xs text-muted mb-6">
                Same-day Karachi COD and nationwide bank transfer available at checkout.
              </p>
              <button
                type="button"
                onClick={() => showToast('Proceeding to COD / Bank Transfer checkout')}
                className="w-full min-h-[44px] bg-red hover:bg-red-hover text-paper text-sm font-semibold rounded-btn"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
