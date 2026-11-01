import React from 'react';
import { CLIENT_LOGOS } from '../data/initialData';

export const ClientTicker: React.FC = () => {
  return (
    <section className="bg-[#eceae3] text-[#141518] py-12 border-b border-[#dedcd3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-8 pb-4 border-b border-[#dedcd3]">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold block">
              Trusted Partnerships
            </span>
            <h3 className="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-[#141518]">
              Institutional & Corporate Clientele
            </h3>
          </div>
          <div className="text-xs text-[#57595d] font-medium">
            Sultanate of Oman • Public Defense & Leading Commercial Enterprises
          </div>
        </div>

        {/* Clean Corporate Grid - Only verified clients from proposal */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.name}
              className="bg-[#f7f6f2] border border-[#dedcd3] p-5 transition-all hover:border-[#141518] flex flex-col justify-between"
            >
              <div>
                <div className="font-sans-body font-bold text-sm text-[#141518]">
                  {client.name}
                </div>
                <div className="text-[11px] font-semibold text-[#c2593f] mt-1.5 uppercase tracking-wide">
                  {client.badge}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
