import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSettings, searchProducts, formatRs } from '../lib/catalog';
import { ASSETS } from '../lib/assets';
import { useCart } from '../context/CartContext';
import { SearchIcon, BagIcon, MenuIcon, CloseIcon } from './Icons';

export const Header: React.FC = () => {
  const settings = getSettings();
  const { totalCount } = useCart();
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const results = query.trim() ? searchProducts(query).slice(0, 5) : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(false);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <>
      {/* Utility Bar */}
      <div className="bg-[#0F0F10] text-[#FBFAF8] border-b border-white/10 text-[11px] uppercase tracking-[0.14em] py-2 px-4 text-center">
        {settings.utilityBar.join('  ·  ')}
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#0F0F10] text-[#FBFAF8] border-b border-white/10">
        <div className="max-w-site mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0">
            <img
              src={ASSETS.logoLight}
              alt={settings.brandName}
              width={130}
              height={36}
              className="w-[130px] h-auto block"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {settings.navigation.map((item) => (
              <Link
                key={item.handle}
                to={`/collections/${item.handle}`}
                className={`text-sm whitespace-nowrap transition-colors py-2 ${
                  item.accent
                    ? 'text-[#D3161C] font-semibold'
                    : 'text-[#FBFAF8] hover:text-[#D3161C]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Predictive Search + Cart */}
          <div className="flex items-center gap-2">
            <div className="relative hidden md:block">
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <input
                  type="search"
                  value={query}
                  onFocus={() => setShowResults(true)}
                  onBlur={() => setTimeout(() => setShowResults(false), 180)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowResults(true);
                  }}
                  placeholder="Search kits, flavors..."
                  className="w-48 lg:w-56 min-h-[40px] px-3 bg-[#1C1917] border border-white/15 text-xs text-paper placeholder-[#A8A29E] rounded-input"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center text-paper hover:text-red"
                >
                  <SearchIcon className="w-4 h-4" />
                </button>
              </form>

              {showResults && results.length > 0 && (
                <div className="absolute right-0 mt-1 w-80 bg-paper text-text border border-hairline rounded-card overflow-hidden z-50">
                  {results.map((p) => (
                    <Link
                      key={p.handle}
                      to={`/products/${p.handle}`}
                      className="flex items-center justify-between gap-3 p-3 hover:bg-bone border-b border-hairline last:border-b-0"
                    >
                      <span className="text-xs font-semibold truncate">{p.title}</span>
                      <span className="text-xs font-bold text-red tabular-nums shrink-0">
                        {formatRs(p.variants[0].price)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/cart"
              aria-label={`Cart, ${totalCount} items`}
              className="min-w-[44px] min-h-[44px] px-2 flex items-center gap-1.5 text-paper hover:text-red transition-colors"
            >
              <BagIcon className="w-5 h-5" />
              <span className="bg-red text-paper text-[11px] font-bold px-1.5 py-0.5 rounded-[4px] tabular-nums">
                {totalCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-paper"
            >
              {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-[#0F0F10] border-t border-white/10 px-6 py-4">
            <nav className="flex flex-col gap-1">
              {settings.navigation.map((item) => (
                <Link
                  key={item.handle}
                  to={`/collections/${item.handle}`}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] flex items-center text-sm border-b border-white/10 last:border-b-0 ${
                    item.accent ? 'text-red font-semibold' : 'text-paper'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
