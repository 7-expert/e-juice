import React, { useState, useEffect } from 'react';
import { getSettings } from '../lib/catalog';

export const AgeGate: React.FC = () => {
  const settings = getSettings();
  const [verified, setVerified] = useState<boolean>(() => {
    try {
      const exp = localStorage.getItem('ejh_age_verified_until');
      return Boolean(exp && Date.now() < Number(exp));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.body.style.overflow = verified ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [verified]);

  if (verified) return null;

  const handleConfirm = () => {
    try {
      const thirtyDays = 30 * 24 * 60 * 60 * 1000;
      localStorage.setItem('ejh_age_verified_until', String(Date.now() + thirtyDays));
    } catch {
      // ignore
    }
    setVerified(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ejh-age-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-6"
    >
      <div className="w-full max-w-md bg-paper border border-hairline rounded-card p-8">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted mb-3">
          {settings.brandName} &middot; Karachi
        </p>
        <h2
          id="ejh-age-title"
          className="font-head text-4xl text-text tracking-[-0.02em] leading-[0.95] mb-3"
        >
          Are you 18 or older?
        </h2>
        <p className="text-sm text-muted mb-6">
          {settings.compliance} You must be of legal age to enter.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 min-h-[44px] px-5 bg-red hover:bg-red-hover text-paper text-sm font-semibold rounded-btn transition-colors"
          >
            Yes, I am 18+
          </button>
          <a
            href="https://www.google.com"
            className="flex-1 min-h-[44px] px-5 border border-hairline hover:border-text text-text text-sm font-semibold rounded-btn flex items-center justify-center transition-colors"
          >
            No, exit
          </a>
        </div>
      </div>
    </div>
  );
};
