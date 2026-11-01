import React from 'react';
import { WHY_CHOOSE_US_POINTS } from '../data/initialData';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="bg-[#141518] text-[#f7f6f2] py-20 sm:py-28 border-b border-[#2a2c31]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#2a2c31]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold">
              Core Principles
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f7f6f2]">
              Why Clients Choose Us
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#a3a199] max-w-md leading-relaxed">
            Discover the foundational principles and technical discipline that position Modern Integrated Trading as a premier operational partner in Oman.
          </p>
        </div>

        {/* Asymmetrical Layout: Mission Split + Principles Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Mission Statement */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#2a2c31] p-8 space-y-6 bg-[#1a1c20]">
              <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold block">
                Our Mission
              </span>

              <p className="font-serif-display text-xl sm:text-2xl text-[#f7f6f2] leading-snug italic">
                “Delivering reliable, cost-effective, and innovative technical services that exceed client expectations.”
              </p>

              <div className="space-y-3 text-xs text-[#a3a199] leading-relaxed pt-4 border-t border-[#2a2c31]">
                <p>
                  This mission underscores our commitment to providing top-notch services that not only meet but surpass the needs of our clients, ensuring long-term satisfaction and operational retention.
                </p>
                <p>
                  Our vision is to be Oman’s leading provider of cold room and technical services with an unyielding reputation for excellence.
                </p>
              </div>

              <div className="pt-4 border-t border-[#2a2c31] text-xs text-[#78766f]">
                Leadership: Mohammed Ashraf (Over 20 Years Experience)
              </div>
            </div>
          </div>

          {/* Right Column: 6 Technical Differentiators */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US_POINTS.map((pt, idx) => (
              <div
                key={pt.title}
                className="border border-[#2a2c31] p-6 hover:border-[#c2593f] transition-colors bg-[#17181c] flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-[#c2593f] font-bold mb-3 flex items-center justify-between">
                    <span>Principle 0{idx + 1}</span>
                  </div>

                  <h3 className="font-serif-display text-lg font-bold text-[#f7f6f2] mb-2">
                    {pt.title}
                  </h3>

                  <p className="text-xs text-[#a3a199] leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
