import React from 'react';
import { WHY_CHOOSE_US_POINTS, CLIENT_LOGOS } from '../data/initialData';
import { ShieldCheck, Award, Users, CheckCircle2 } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="relative bg-[#141518] text-[#f7f6f2] py-20 sm:py-28 border-b border-[#2a2c31] overflow-hidden">
      
      {/* Background Industrial Facility Photo with Gradient Overlay */}
      <div className="absolute inset-0 z-0 opacity-15 mix-blend-luminosity pointer-events-none">
        <img
          src="/assets/images/case_bishara_commercial_amc_1794226263843.jpg"
          alt="Technical Commercial MEP and HVAC Infrastructure in Oman"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141518] via-[#141518]/90 to-[#141518]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#141518] via-transparent to-[#141518]"></div>
      </div>

      {/* Subtle Grid Lines */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#f7f6f2 1px, transparent 1px), linear-gradient(90deg, #f7f6f2 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* ==========================================
            PART 1: CORE PRINCIPLES & VALUE PROPOSITIONS
           ========================================== */}
        <div>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-[#2a2c31]">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold block">
                Foundational Principles & Trust
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f7f6f2]">
                Why Clients Choose Us
              </h2>
            </div>
            <div className="max-w-md space-y-1">
              <div className="text-xs uppercase tracking-wider font-bold text-[#c2593f]">
                At a Glance: 20+ Years • 98% Satisfaction • 15% Energy Cut
              </div>
              <p className="text-xs sm:text-sm text-[#a3a199] leading-relaxed">
                Discover the engineering discipline, public sector trust, and technical standards that make Modern Integrated Trading L.L.C. Oman's preferred contractor.
              </p>
            </div>
          </div>

          {/* Asymmetrical Layout: Mission Split + 6 Principles Index */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left Column: Mission Statement & Fast Highlights */}
            <div className="lg:col-span-5 flex flex-col justify-between border border-[#2a2c31] p-8 bg-[#1a1c20]/90 backdrop-blur-xs space-y-6">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold block">
                  Our Direct Mission
                </span>

                <p className="font-serif-display text-2xl sm:text-3xl text-[#f7f6f2] leading-snug italic font-normal">
                  “Delivering reliable, cost-effective, and innovative technical services that exceed client expectations.”
                </p>

                <p className="text-xs text-[#a3a199] leading-relaxed pt-2 border-t border-[#2a2c31]">
                  Surpassing specifications with uncompromising accountability across HVAC, industrial refrigeration, ducting, and mechanical-electrical maintenance.
                </p>

                {/* Scannable Metric Callouts */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#2a2c31]">
                  <div className="p-3 bg-[#141518] border border-[#2a2c31]">
                    <div className="text-xl sm:text-2xl font-bold text-[#c2593f]">20+ Yrs</div>
                    <div className="text-[11px] text-[#a3a199] mt-0.5 font-medium">Founder Leadership</div>
                  </div>
                  <div className="p-3 bg-[#141518] border border-[#2a2c31]">
                    <div className="text-xl sm:text-2xl font-bold text-[#f7f6f2]">98%</div>
                    <div className="text-[11px] text-[#a3a199] mt-0.5 font-medium">Approval Rating</div>
                  </div>
                </div>

                {/* Standout BMS Automation Integration Callout */}
                <div className="p-3 bg-[#141518] border-l-2 border-[#c2593f] border-y border-r border-[#2a2c31] space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#c2593f] uppercase tracking-wider">Standout Advantage</span>
                    <span className="text-[#a3a199] font-mono">DDC • BACnet</span>
                  </div>
                  <div className="text-xs font-bold text-white">
                    Integrated BMS & Facility Telemetry
                  </div>
                  <div className="text-[11px] text-[#ccc9bf] leading-snug">
                    Unlike single-trade contractors, we bridge heavy mechanical chillers and ductwork with centralized BMS automation for complete facility oversight.
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#2a2c31] flex items-center justify-between text-xs text-[#78766f]">
                <span>Headquarters: Muscat, Oman</span>
                <span className="text-[#c2593f] font-semibold">24/7 Technical Support</span>
              </div>
            </div>

            {/* Right Column: 6 Principles with Instant-Read Takeaways */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_US_POINTS.map((pt, idx) => (
                <div
                  key={pt.title}
                  className="border border-[#2a2c31] p-5 hover:border-[#c2593f] transition-all bg-[#17181c]/95 flex flex-col justify-between group"
                >
                  <div className="space-y-2.5">
                    {/* Header line with badge */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[10px] uppercase font-bold text-[#78766f]">
                        Principle 0{idx + 1}
                      </span>
                      <span className="text-[10px] bg-[#1f2127] text-[#c2593f] font-bold px-2 py-0.5 border border-[#2a2c31]">
                        {pt.badge}
                      </span>
                    </div>

                    {/* Instant Read Takeaway Hook (Bold & Prominent) */}
                    <div className="text-xs sm:text-sm font-bold text-[#f7f6f2] bg-[#141518] p-2 border-l-2 border-[#c2593f]">
                      {pt.takeaway}
                    </div>

                    <h3 className="font-serif-display text-base font-bold text-[#f7f6f2]">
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

        {/* =========================================================================
            PART 2: INTEGRATED CLIENTELE SECTION (NATURAL CONTINUATION OF PROVEN TRUST)
           ========================================================================= */}
        <div className="pt-10 border-t border-[#2a2c31]">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-8 pb-4 border-b border-[#2a2c31]">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold block">
                Empirical Proof & Long-Term Partnerships
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f7f6f2]">
                Institutional & Corporate Clientele
              </h3>
            </div>
            <div className="text-xs text-[#a3a199] font-medium flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#c2593f]" />
              <span>Sultanate of Oman • Royal Households, Defense Ministries & Leading Conglomerates</span>
            </div>
          </div>

          {/* Clean High-Contrast Grid with Instant-Scan Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="bg-[#1a1c20] border border-[#2a2c31] p-4 transition-all hover:border-[#c2593f] hover:bg-[#1f2227] flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 tracking-wider ${
                      client.badge === 'Government' 
                        ? 'bg-[#c2593f]/20 text-[#c2593f] border border-[#c2593f]/40'
                        : client.badge === 'Defense'
                        ? 'bg-amber-950/40 text-amber-400 border border-amber-800/40'
                        : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                    }`}>
                      {client.badge}
                    </span>
                    <span className="text-[10px] text-[#78766f]">OM</span>
                  </div>

                  <div className="font-sans-body font-bold text-xs sm:text-sm text-[#f7f6f2] group-hover:text-white leading-tight pt-1">
                    {client.name}
                  </div>
                </div>

                <div className="text-[10px] text-[#78766f] group-hover:text-[#a3a199] transition pt-2 border-t border-[#2a2c31] mt-3">
                  {client.sector || 'Verified Client'}
                </div>
              </div>
            ))}
          </div>

          {/* Credential Reassurance Footnote */}
          <div className="mt-8 p-4 bg-[#1a1c20]/60 border border-[#2a2c31] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a3a199]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c2593f] shrink-0" />
              <span>All installations and services comply with strict ministry procurement and civil defense safety protocols.</span>
            </div>
            <div className="text-[11px] font-semibold text-[#f7f6f2]">
              Security Cleared Engineering Personnel
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
