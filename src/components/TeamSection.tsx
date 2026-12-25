import React from 'react';
import { COMPANY_CONTACT } from '../data/initialData';
import { Phone, Mail, MapPin } from 'lucide-react';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="relative bg-[#f7f6f2] py-20 sm:py-28 border-b border-[#dedcd3] overflow-hidden">
      
      {/* Subtle Engineering Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#141518 1px, transparent 1px), linear-gradient(90deg, #141518 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#dedcd3]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold">
              Experienced Leadership
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#141518]">
              Meet Our Expert Team
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#57595d] max-w-md leading-relaxed">
            Decades of combined technical experience delivering precision, reliability, and competitive pricing across the Sultanate of Oman.
          </p>
        </div>

        {/* Technical Dossier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          
          {/* Mohammed Ashraf */}
          <div className="bg-white border border-[#dedcd3] p-8 space-y-6 hover:border-[#141518] hover:shadow-sm transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-[#dedcd3] pb-4">
                <div>
                  <span className="text-xs text-[#c2593f] font-bold uppercase tracking-wider block mb-1">
                    Founder & Technical Director
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold text-[#141518]">
                    Mohammed Ashraf
                  </h3>
                  <div className="text-xs text-[#57595d] mt-0.5 font-medium">
                    Technical Leader • Over 20 Years Field Experience
                  </div>
                </div>

                <div className="w-10 h-10 bg-[#141518] text-[#f7f6f2] font-bold text-xs flex items-center justify-center shrink-0">
                  01
                </div>
              </div>

              <div className="p-3 bg-[#f7f6f2] border-l-2 border-[#c2593f] text-xs">
                <strong className="text-[#141518] font-bold block">Core Expertise:</strong>
                <span className="text-[#57595d]">HVAC Engineering • Industrial Cold Rooms • Turnkey AMC Contracting</span>
              </div>

              <p className="text-xs sm:text-sm text-[#3d4046] leading-relaxed">
                <strong className="text-[#141518] font-bold">Over 20 Years Leading Technical Operations:</strong> Directing large-scale HVAC installations, turnkey cold room engineering, and MEP projects across Oman’s government ministries, defense commands, and private enterprises.
              </p>
            </div>

            <div className="pt-4 border-t border-[#dedcd3] flex flex-wrap items-center justify-between gap-3 text-xs">
              <a
                href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-1.5 text-[#141518] hover:text-[#c2593f] transition font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-[#c2593f]" />
                <span>{COMPANY_CONTACT.phone}</span>
              </a>

              <a
                href={`mailto:${COMPANY_CONTACT.ashrafEmail || 'ashraf@mi-trading-llc.com'}`}
                className="inline-flex items-center gap-1.5 text-[#57595d] hover:text-[#141518] transition font-medium"
              >
                <Mail className="w-3.5 h-3.5 text-[#78766f]" />
                <span>{COMPANY_CONTACT.ashrafEmail || 'ashraf@mi-trading-llc.com'}</span>
              </a>
            </div>
          </div>

          {/* Muhammed Azhar */}
          <div className="bg-white border border-[#dedcd3] p-8 space-y-6 hover:border-[#141518] hover:shadow-sm transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-[#dedcd3] pb-4">
                <div>
                  <span className="text-xs text-[#c2593f] font-bold uppercase tracking-wider block mb-1">
                    Senior Field Technician & HVAC Supervisor
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold text-[#141518]">
                    Muhammed Azhar
                  </h3>
                  <div className="text-xs text-[#57595d] mt-0.5 font-medium">
                    Senior Operations Supervisor • Over 15 Years Field Practice
                  </div>
                </div>

                <div className="w-10 h-10 bg-[#eceae3] text-[#141518] font-bold text-xs flex items-center justify-center shrink-0 border border-[#dedcd3]">
                  02
                </div>
              </div>

              <div className="p-3 bg-[#f7f6f2] border-l-2 border-[#141518] text-xs">
                <strong className="text-[#141518] font-bold block">Field Leadership:</strong>
                <span className="text-[#57595d]">AC Commissioning • GI/PI Ducting Erection • Rapid 24/7 Breakdown Dispatch</span>
              </div>

              <p className="text-xs sm:text-sm text-[#3d4046] leading-relaxed">
                <strong className="text-[#141518] font-bold">Over 15 Years Hands-On Supervisory Practice:</strong> Supervising on-site AC commissioning, complex ducting fabrication, and emergency cold room repairs with strict compliance to safety codes.
              </p>
            </div>

            <div className="pt-4 border-t border-[#dedcd3] space-y-2 text-xs text-[#57595d]">
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#141518] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#c2593f]" />
                  <span>Direct Mobile / WhatsApp:</span>
                </span>
                <a 
                  href="tel:+96894783440"
                  className="font-bold text-[#141518] hover:text-[#c2593f] transition"
                >
                  +968 94783440
                </a>
              </div>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-[#f0eee6]">
                <span className="font-medium text-[#141518] flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#78766f]" />
                  <span>Official Email:</span>
                </span>
                <a 
                  href="mailto:azhar@mi-trading-llc.com"
                  className="font-semibold text-[#141518] hover:text-[#c2593f] transition break-all"
                >
                  azhar@mi-trading-llc.com
                </a>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#f0eee6]">
                <span className="flex items-center gap-1 text-[#78766f]">
                  <MapPin className="w-3 h-3 text-[#78766f]" />
                  <span>Service Depot:</span>
                </span>
                <span className="text-[#141518] font-medium">Ghobra, Muscat, Oman</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
