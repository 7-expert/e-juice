import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCollection, getSettings } from '../lib/catalog';
import { ASSETS } from '../lib/assets';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';
import { Reveal } from '../components/Reveal';
import { DeviceShowcase3D } from '../components/DeviceShowcase3D';
import { ArrowRightIcon, StarIcon } from '../components/Icons';
import { useCart } from '../context/CartContext';

const TRENDING_TABS = [
  { key: 'all', label: 'All' },
  { key: 'freebase', label: 'E-Liquids' },
  { key: 'vaporizers', label: 'Pod Kits' },
  { key: 'disposable', label: 'Disposables' },
  { key: 'coils-pods', label: 'Accessories' },
];

export const HomePage: React.FC = () => {
  const settings = getSettings();
  const { showToast } = useCart();
  const { products: hotDeals } = getCollection('sale');

  const [videoIdx, setVideoIdx] = useState(0);
  const [bannerIdx, setBannerIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('all');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIdx((i) => (i + 1) % ASSETS.banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const trendingProducts = getCollection(activeTab).products.slice(0, 4);

  return (
    <main>
      {/* 1. HERO BANNER (stacked on mobile, overlay card on desktop) */}
      <section className="relative lg:min-h-[600px] flex flex-col lg:flex-row lg:items-center overflow-hidden bg-[#FBFAF8] border-b border-hairline">
        <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-0">
          <img
            src={ASSETS.banners[bannerIdx]}
            alt="E-Juice Hub Hero Banner"
            className="w-full h-full object-cover transition-opacity duration-500"
          />
        </div>
        <div className="relative z-10 max-w-site w-full mx-auto px-4 sm:px-6 py-8 lg:py-20">
          <div className="max-w-lg lg:p-8 lg:bg-[#FBFAF8]/95 lg:border lg:border-[#E3DFD8] lg:rounded-card">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B6B72] font-semibold mb-2">
              {settings.hero.eyebrow}
            </p>
            <h1 className="font-head text-4xl sm:text-5xl lg:text-[64px] text-[#16161A] tracking-[-0.02em] leading-[0.95] mb-3">
              Vape Smarter.{' '}
              <span className="text-[#D3161C] block">Live Better.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] mb-6 max-w-md">
              {settings.hero.subline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/collections/sale"
                className="min-h-[44px] px-6 bg-[#D3161C] hover:bg-[#B51217] text-[#FBFAF8] text-sm font-semibold rounded-btn inline-flex items-center gap-2 transition-colors"
              >
                Shop Now
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                to="/collections/all"
                className="min-h-[44px] px-5 bg-[#0F0F10] hover:bg-[#D3161C] text-[#FBFAF8] text-sm font-semibold rounded-btn inline-flex items-center transition-colors"
              >
                {settings.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="border-b border-hairline bg-paper">
        <div className="max-w-site mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 divide-x divide-hairline">
          {settings.trustStrip.map((item) => (
            <div key={item} className="py-6 px-4 text-sm font-semibold text-text text-center">
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* 3. CATEGORY GRID (6 tiles) */}
      <section className="py-16 border-b border-hairline">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-head text-3xl md:text-5xl text-text tracking-[-0.02em]">
                Shop by Category
              </h2>
              <Link
                to="/collections/all"
                className="min-h-[40px] px-4 bg-ink text-paper text-xs font-semibold rounded-btn inline-flex items-center gap-1.5"
              >
                View All <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {ASSETS.categories.map((img, idx) => (
              <Reveal key={img} delay={idx * 50}>
                <Link
                  to={`/collections/${settings.navigation[idx]?.handle || 'all'}`}
                  className="group block bg-paper border border-hairline hover:border-red hover:-translate-y-[2px] rounded-card overflow-hidden transition-all"
                >
                  <ProductImage src={img} alt={`Category ${idx + 1}`} aspectClass="aspect-[4/3]" />
                  <div className="p-4 flex items-center justify-between border-t border-hairline">
                    <span className="font-semibold text-sm md:text-base text-text">
                      {settings.navigation[idx]?.label || 'Collection'}
                    </span>
                    <ArrowRightIcon className="w-4 h-4 text-muted group-hover:text-red group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEQUENTIAL 4-VIDEO SHOWCASE (after 3rd section) */}
      <section className="relative h-[65vh] min-h-[420px] overflow-hidden bg-ink border-b border-hairline">
        <video
          key={ASSETS.videos[videoIdx]}
          src={ASSETS.videos[videoIdx]}
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoIdx((i) => (i + 1) % ASSETS.videos.length)}
          className="w-full h-full object-cover block"
        />
      </section>

      {/* 5. DUAL PROMO BANNERS (from public/banners) */}
      <section className="py-12 border-b border-hairline">
        <div className="max-w-site mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative min-h-[260px] rounded-card overflow-hidden border border-hairline bg-ink text-paper flex items-center">
            <img
              src={ASSETS.banners[1]}
              alt="Big Savings Up to 50% Off"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 m-5 p-6 bg-[#FBFAF8]/90 border border-[#E3DFD8] rounded-card max-w-[260px]">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B72] font-semibold mb-1.5">Big Savings</p>
              <h3 className="font-head text-2xl text-[#16161A] mb-1.5">
                Up to <span className="text-[#D3161C]">50% OFF</span>
              </h3>
              <p className="text-xs text-[#57534E] mb-4">Don&apos;t miss out on our Karachi deals.</p>
              <Link
                to="/collections/sale"
                className="min-h-[40px] px-4 bg-[#D3161C] hover:bg-[#B51217] text-[#FBFAF8] text-xs font-semibold rounded-btn inline-flex items-center gap-1.5 transition-colors"
              >
                Shop Deals <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[260px] rounded-card overflow-hidden border border-hairline bg-ink text-paper flex items-center">
            <img
              src={ASSETS.banners[2]}
              alt="Premium E-Liquids"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 m-5 p-6 bg-[#FBFAF8]/90 border border-[#E3DFD8] rounded-card max-w-[260px]">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B72] font-semibold mb-1.5">Small Batch</p>
              <h3 className="font-head text-2xl text-[#16161A] mb-1.5">Premium E-Liquids</h3>
              <p className="text-xs text-[#57534E] mb-4">Freebase &amp; nic salts in stock now.</p>
              <Link
                to="/collections/freebase"
                className="min-h-[40px] px-4 bg-[#0F0F10] hover:bg-[#D3161C] text-[#FBFAF8] text-xs font-semibold rounded-btn inline-flex items-center gap-1.5 transition-colors"
              >
                Explore <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3D PRODUCT SHOWCASE */}
      <DeviceShowcase3D />

      {/* HOT DEALS RAIL */}
      <section className="py-16 border-b border-hairline">
        <div className="max-w-site mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-head text-3xl md:text-5xl text-text tracking-[-0.02em]">
              Hot Deals
            </h2>
            <Link to="/collections/sale" className="text-sm font-semibold text-red underline">
              View all deals
            </Link>
          </div>
          <div className="flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto pb-4 lg:pb-0 snap-x snap-mandatory">
            {hotDeals.slice(0, 4).map((p) => (
              <div key={p.handle} className="min-w-[260px] lg:min-w-0 snap-start">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS WITH TABS */}
      <section className="py-16 border-b border-hairline">
        <div className="max-w-site mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h2 className="font-head text-3xl md:text-5xl text-text tracking-[-0.02em]">
              Trending now
            </h2>
            <div className="flex flex-wrap gap-2" role="tablist">
              {TRENDING_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`min-h-[40px] px-4 text-xs font-semibold border rounded-btn transition-colors ${
                    activeTab === tab.key
                      ? 'bg-ink text-paper border-ink'
                      : 'border-hairline text-muted hover:text-text'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {trendingProducts.map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* POD KIT OR VAPE KIT? */}
      <section className="py-16 border-b border-hairline bg-bone">
        <div className="max-w-site mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-head text-3xl md:text-5xl text-text tracking-[-0.02em] mb-4">
              Pod kit or Vape kit?
            </h2>
            <p className="text-base text-muted mb-6">
              Compact &amp; powerful pod systems for nic salts, or regulated box mods for big flavour and freebase clouds.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/collections/vaporizers"
                className="min-h-[44px] px-6 bg-red hover:bg-red-hover text-paper text-sm font-semibold rounded-btn inline-flex items-center"
              >
                Shop Pod Kits
              </Link>
              <Link
                to="/collections/freebase"
                className="min-h-[44px] px-6 border border-hairline hover:border-red text-text text-sm font-semibold rounded-btn inline-flex items-center bg-paper"
              >
                Shop Freebase
              </Link>
            </div>
          </div>
          <div>
            <ProductImage
              src={ASSETS.deviceLineArt}
              alt="Pod kit and vape kit comparison"
              aspectClass="aspect-[5/4]"
            />
          </div>
        </div>
      </section>

      {/* SHOP BY PRICE */}
      <section className="py-16 border-b border-hairline">
        <div className="max-w-site mx-auto px-6">
          <h2 className="font-head text-3xl md:text-5xl text-text tracking-[-0.02em] mb-8">
            Shop by price
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {['Under Rs. 2,000', 'Rs. 2,000 – 4,000', 'Rs. 4,000 – 8,000', 'Over Rs. 8,000'].map(
              (tier) => (
                <Link
                  key={tier}
                  to="/collections/all"
                  className="p-5 bg-[#F1EFEA] border border-[#D6D3CD] hover:border-[#D3161C] hover:bg-[#FBFAF8] hover:-translate-y-[2px] rounded-card flex items-center justify-between font-semibold text-sm tabular-nums transition-all"
                >
                  <span>{tier}</span>
                  <ArrowRightIcon className="w-4 h-4 text-[#D3161C]" />
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-16 border-b border-hairline">
        <div className="max-w-site mx-auto px-6">
          <div className="flex items-center gap-2 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="w-4 h-4 text-[#F5A623]" />
            ))}
            <span className="text-sm font-bold tabular-nums ml-1">
              {settings.reviewScore} &middot; {settings.reviewCount} Google reviews
            </span>
          </div>
          <h2 className="font-head text-3xl md:text-5xl text-text tracking-[-0.02em] mb-8">
            Verified Karachi vapers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {settings.reviews.map((rev) => (
              <blockquote
                key={rev.id}
                className="p-6 bg-paper border border-hairline rounded-card flex flex-col justify-between"
              >
                <p className="text-sm text-text mb-4">“{rev.quote}”</p>
                <footer className="text-xs text-muted font-semibold">
                  {rev.name} &mdash; {rev.area}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FIT FINDER BANNER */}
      <section className="bg-ink text-paper py-14">
        <div className="max-w-site mx-auto px-6 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#A8A29E] mb-2">
              Fit Finder
            </p>
            <h2 className="font-head text-3xl md:text-4xl tracking-[-0.02em]">
              Find pods and coils for your device
            </h2>
          </div>
          <Link
            to="/collections/coils-pods"
            className="min-h-[44px] px-6 bg-red hover:bg-red-hover text-paper text-sm font-semibold rounded-btn inline-flex items-center"
          >
            Browse Coils &amp; Pods
          </Link>
        </div>
      </section>

      {/* BRANCHES */}
      <section className="py-16 border-b border-hairline">
        <div className="max-w-site mx-auto px-6">
          <h2 className="font-head text-3xl md:text-5xl text-text tracking-[-0.02em] mb-8">
            Karachi branches
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {settings.branches.map((b) => (
              <div key={b.id} className="p-6 bg-paper border border-hairline rounded-card">
                <h3 className="font-head text-xl mb-2">{b.name}</h3>
                <p className="text-sm text-muted mb-3">
                  {b.address} &middot; {b.hours}
                </p>
                <a
                  href={b.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-red underline"
                >
                  Get directions
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + NEWSLETTER */}
      <section className="py-16">
        <div className="max-w-site mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-head text-3xl mb-6">Frequently asked</h2>
            <div className="border-t border-hairline">
              {settings.faqs.map((faq) => (
                <details key={faq.q} className="border-b border-hairline py-4">
                  <summary className="font-semibold text-sm cursor-pointer">{faq.q}</summary>
                  <p className="mt-2 text-sm text-muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="p-8 bg-bone border border-hairline rounded-card self-start">
            <h2 className="font-head text-2xl mb-2">Restock alerts</h2>
            <p className="text-sm text-muted mb-5">
              Get notified when new Oxva, Caliburn, and Tokyo batches land in Karachi.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.trim()) return;
                showToast('Subscribed to restock alerts');
                setEmail('');
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 min-h-[44px] px-3 bg-paper border border-hairline rounded-input text-sm"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 bg-red hover:bg-red-hover text-paper text-sm font-semibold rounded-btn"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
