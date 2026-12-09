import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const ToastContainer: React.FC = () => {
  const { toasts } = useCart();
  if (toasts.length === 0) return null;

  return (
    <div aria-live="polite" className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="bg-ink text-paper border border-red px-4 py-3 rounded-btn flex items-center gap-4 text-sm"
        >
          <span>{t.text}</span>
          <Link to="/cart" className="text-red font-semibold underline">
            View cart
          </Link>
        </div>
      ))}
    </div>
  );
};
