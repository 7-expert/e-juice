import React from 'react';
import { Link } from 'react-router-dom';
import { getSettings } from '../lib/catalog';
import { ASSETS } from '../lib/assets';

export const Footer: React.FC = () => {
  const settings = getSettings();

  return (
    <footer className="bg-ink text-paper pt-16 pb-8 border-t border-white/10">
      <div className="max-w-site mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div>
            <img
              src={ASSETS.logoLight}
              alt={settings.brandName}
              width={140}
              height={39}
              loading="lazy"
              className="w-[140px] h-auto mb-4"
            />
            <p className="text-sm text-[#A8A29E] max-w-xs">
              100% original hardware &amp; e-liquids in Karachi since 2016.
              <br />
              WhatsApp: {settings.whatsapp}
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#A8A29E] mb-4">
              Shop
            </h3>
            <ul className="space-y-2 text-sm">
              {settings.navigation.slice(0, 4).map((item) => (
                <li key={item.handle}>
                  <Link to={`/collections/${item.handle}`} className="hover:text-red">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#A8A29E] mb-4">
              Help &amp; Info
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/pages/contact" className="hover:text-red">Contact &amp; Branches</Link></li>
              <li><Link to="/pages/faq" className="hover:text-red">FAQ</Link></li>
              <li><Link to="/search" className="hover:text-red">Search Catalog</Link></li>
              <li><Link to="/cart" className="hover:text-red">Shopping Cart</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-[#A8A29E]">
          <p>{settings.compliance}</p>
          <p>&copy; {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
