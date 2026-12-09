import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => (
  <main className="py-24 text-center px-6">
    <h1 className="font-head text-5xl mb-4">404</h1>
    <p className="text-sm text-muted mb-6">Page not found.</p>
    <Link
      to="/"
      className="min-h-[44px] px-6 bg-red text-paper text-sm font-semibold rounded-btn inline-flex items-center"
    >
      Return Home
    </Link>
  </main>
);
