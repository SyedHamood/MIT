import React from 'react';
import { COMPANY_CONTACT } from '../data/initialData';
import { ArrowRight, Phone } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative bg-[#141518] text-[#f7f6f2] border-b border-[#2a2c31] overflow-hidden">
      
      {/* Background Architectural Facility Image with Bottom Fade */}
      <div className="absolute inset-0 z-0 opacity-25 mix-blend-luminosity">
        <img
          src="/assets/images/hero_hvac_plant_1794226257769.jpg"
          alt="Modern Commercial Rooftop Chiller Plant and HVAC Engineering Installation"
          className="w-full h-full object-cover object-center"
        />
        {/* Architectural Gradient Fade to Bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141518] via-[#141518]/70 to-[#141518]/90"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#141518] to-transparent"></div>
      </div>

      {/* Subtle Architectural Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#f7f6f2 1px, transparent 1px), linear-gradient(90deg, #f7f6f2 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
        
        {/* Top Corporate Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2c31] pb-4 mb-10 text-xs text-[#a3a199]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#c2593f]"></span>
            <span className="font-semibold uppercase tracking-wider text-[#f7f6f2]">
              Technical Services Provider
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span>Muscat, Sultanate of Oman</span>
            <span className="text-[#57595d]">•</span>
            <span>HVAC Solutions, Cold Chain, BMS Automation & MEP Engineering</span>
          </div>
        </div>

        {/* Asymmetrical Main Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Authoritative Editorial Typography */}
          <div className="lg:col-span-8 space-y-8">
            
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold block">
                Technical Services Division
              </span>

              {/* Bold Editorial Serif Display Title */}
              <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#f7f6f2] leading-[1.02]">
                Modern Integrated <span className="italic font-serif-display text-[#c2593f]">Trading.</span>
              </h1>
            </div>

            {/* Sub-headline from Proposal Page 1 & 4 with prominent BMS integration */}
            <p className="text-base sm:text-lg text-[#ccc9bf] font-normal leading-relaxed max-w-2xl">
              Turnkey HVAC and air conditioning solutions, industrial cold room construction, Building Management Systems (BMS) automation, ducting, and mechanical-electrical engineering for prestigious clients across the Sultanate of Oman.
            </p>

            {/* Asymmetrical Credential Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#2a2c31]">
              <div className="p-3 bg-[#17181c] border border-[#2a2c31] space-y-1">
                <div className="text-[10px] font-bold text-[#c2593f] uppercase tracking-wider">
                  Public Sector Credentials
                </div>
                <div className="text-sm font-bold text-[#f7f6f2]">
                  MOH, RCA, ROP & RAFO
                </div>
                <div className="text-[11px] text-[#a3a199]">Ministry & Royal Household approved</div>
              </div>

              <div className="p-3 bg-[#17181c] border border-[#2a2c31] space-y-1">
                <div className="text-[10px] font-bold text-[#c2593f] uppercase tracking-wider">
                  Field Leadership
                </div>
                <div className="text-sm font-bold text-[#f7f6f2]">
                  20+ Years Oman Experience
                </div>
                <div className="text-[11px] text-[#a3a199]">Mohammed Ashraf & Muhammed Azhar</div>
              </div>

              <div className="p-3 bg-[#17181c] border border-[#2a2c31] space-y-1">
                <div className="text-[10px] font-bold text-[#c2593f] uppercase tracking-wider">
                  Energy Efficiency & BMS
                </div>
                <div className="text-sm font-bold text-[#f7f6f2]">
                  15% Documented Savings
                </div>
                <div className="text-[11px] text-[#a3a199]">Automated telemetry (Zawawi Group)</div>
              </div>

              <div className="p-3 bg-[#17181c] border border-[#2a2c31] space-y-1">
                <div className="text-[10px] font-bold text-[#c2593f] uppercase tracking-wider">
                  Client Satisfaction
                </div>
                <div className="text-sm font-bold text-[#f7f6f2]">
                  98% Approval Rating
                </div>
                <div className="text-[11px] text-[#a3a199]">Long-term public & private retention</div>
              </div>
            </div>

            {/* Clean Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => handleScrollTo('bms-automation')}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>BMS Automation Feature ↓</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleScrollTo('services')}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#40434b] hover:border-[#f7f6f2] text-[#ccc9bf] hover:text-[#f7f6f2] text-xs font-semibold uppercase tracking-wider transition cursor-pointer bg-[#1c1d22]"
              >
                <span>5 Core Divisions</span>
              </button>

              <button
                onClick={() => handleScrollTo('contact')}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#40434b] hover:border-[#f7f6f2] text-[#ccc9bf] hover:text-[#f7f6f2] text-xs font-semibold uppercase tracking-wider transition cursor-pointer bg-[#1c1d22]"
              >
                <span>Request Inspection</span>
              </button>

              <a
                href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-1.5 px-3 py-3.5 text-xs text-[#a3a199] hover:text-white transition font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#c2593f]" />
                <span>{COMPANY_CONTACT.phone}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Architectural Engineering Spec Box with Standout BMS Highlight */}
          <div className="lg:col-span-4 space-y-4">
            
            <div className="bg-[#1c1e22] border border-[#2a2c31] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#2a2c31] pb-3 text-xs">
                <span className="text-[#a3a199] font-medium uppercase tracking-wider">Operational Standards</span>
                <span className="text-[#c2593f] font-semibold">Oman Climate</span>
              </div>

              {/* Standout BMS Automation Integration Highlight inside Spec Box */}
              <div className="p-3 bg-[#141518] border-l-2 border-[#c2593f] border-y border-r border-[#2a2c31] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#c2593f] font-bold uppercase tracking-wider">
                    Central Automation Backbone
                  </span>
                  <span className="text-[9px] text-[#a3a199] font-mono">BACnet • Modbus</span>
                </div>
                <div className="text-[#f7f6f2] font-bold text-sm">
                  Building Management Systems (BMS)
                </div>
                <div className="text-[11px] text-[#ccc9bf] leading-snug">
                  Direct Digital Control (DDC) panels interconnecting chillers, AHUs, and automated energy telemetry.
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="text-[10px] text-[#78766f] font-bold uppercase tracking-wider">Thermal Capability</div>
                  <div className="text-[#f7f6f2] font-bold text-sm mt-0.5">
                    <span className="text-[#c2593f]">-40°C to +15°C</span> Blast Freezing & Chillers
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-[#78766f] font-bold uppercase tracking-wider">HVAC & Ducting</div>
                  <div className="text-[#f7f6f2] font-bold text-sm mt-0.5">
                    Split, Package & Cassette AC with GI/PI Ductwork
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-[#78766f] font-bold uppercase tracking-wider">Thermal Insulation</div>
                  <div className="text-[#f7f6f2] font-medium text-sm mt-0.5">
                    <strong className="text-white">PIR/PUR Panels</strong> & Aluminum Cladding Jacketing
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-[#78766f] font-bold uppercase tracking-wider">Central Operations Center</div>
                  <div className="text-[#f7f6f2] font-medium text-sm mt-0.5">
                    Ghobra, Near Makkah Hypermarket, Muscat
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#2a2c31] text-xs text-[#78766f] flex items-center justify-between font-medium">
                <span>Facility Status: <strong className="text-emerald-400 font-semibold">Active</strong></span>
                <span className="text-[#c2593f] font-bold">24/7 Rapid Dispatch</span>
              </div>
            </div>

            {/* Corporate Note */}
            <div className="border border-[#2a2c31] p-4 text-xs text-[#a3a199] leading-relaxed">
              All engineering installations adhere strictly to Royal Oman Police, civil defense, and ministry procurement safety protocols.
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
