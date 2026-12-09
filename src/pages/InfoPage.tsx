import React from 'react';
import { getSettings } from '../lib/catalog';

export const InfoPage: React.FC<{ mode: 'contact' | 'faq' }> = ({ mode }) => {
  const settings = getSettings();

  if (mode === 'faq') {
    return (
      <main className="py-12">
        <div className="max-w-site mx-auto px-6 max-w-3xl">
          <h1 className="font-head text-4xl md:text-5xl mb-8">Frequently Asked Questions</h1>
          <div className="border-t border-hairline">
            {settings.faqs.map((faq) => (
              <details key={faq.q} className="border-b border-hairline py-4" open>
                <summary className="font-semibold cursor-pointer">{faq.q}</summary>
                <p className="mt-2 text-sm text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12">
      <div className="max-w-site mx-auto px-6">
        <h1 className="font-head text-4xl md:text-5xl mb-4">Contact &amp; Branches</h1>
        <p className="text-sm text-muted mb-8">WhatsApp: {settings.whatsapp}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {settings.branches.map((b) => (
            <div key={b.id} className="p-6 bg-paper border border-hairline rounded-card">
              <h2 className="font-head text-xl mb-2">{b.name}</h2>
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
    </main>
  );
};
