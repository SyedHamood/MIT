import React from 'react';
import { useApp } from '../context/AppContext';
import { CORE_SERVICES } from '../data/initialData';
import { ArrowUpRight, FileText } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const { setActiveServiceForQuote, setSelectedServiceModal } = useApp();

  const handleRequestQuote = (serviceTitle: string) => {
    setActiveServiceForQuote(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const primaryService = CORE_SERVICES.find(s => s.id === 'cold-room-solutions') || CORE_SERVICES[0];
  const secondaryServices = CORE_SERVICES.filter(s => s.id !== 'cold-room-solutions');

  return (
    <section id="services" className="bg-[#f7f6f2] py-20 sm:py-28 border-b border-[#dedcd3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#dedcd3]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold">
              Specialized Services
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#141518]">
              Technical Capabilities & Infrastructure
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#57595d] max-w-md leading-relaxed">
            Delivering specialized cold storage construction, electrical load optimization, and commercial plumbing across high-demand facilities in Oman.
          </p>
        </div>

        {/* Asymmetrical Layout: Major Anchor Feature + Image Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
          
          {/* Major Anchor: Cold Room Solutions (Hero Feature) */}
          <div className="lg:col-span-7 bg-white border border-[#dedcd3] p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-[#dedcd3] pb-4">
                <span className="text-xs font-bold text-[#c2593f] uppercase tracking-wide">
                  Flagship Specialization
                </span>
                <span className="text-xs text-[#57595d] font-medium">
                  Custom Engineered for Oman's Climate
                </span>
              </div>

              <div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#141518] mb-3">
                  {primaryService.title}
                </h3>
                <p className="text-sm text-[#3d4046] leading-relaxed">
                  {primaryService.shortDesc}
                </p>
              </div>

              {/* Technical Specifications Table */}
              <div className="bg-[#f7f6f2] border border-[#dedcd3] p-5 space-y-3">
                <div className="text-xs uppercase tracking-wider text-[#57595d] font-bold">
                  Technical Specifications & Deliverables
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#141518]">
                  {primaryService.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-[#c2593f] font-bold text-xs">→</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-6 mt-6 border-t border-[#dedcd3] flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => setSelectedServiceModal(primaryService)}
                className="text-xs font-semibold text-[#57595d] hover:text-[#141518] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#c2593f]" />
                <span>View Full Specifications</span>
              </button>

              <button
                onClick={() => handleRequestQuote(primaryService.title)}
                className="px-5 py-2.5 bg-[#141518] hover:bg-[#c2593f] text-[#f7f6f2] text-xs font-semibold uppercase tracking-wider transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Request Quotation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: High Quality Technical Facility Image Box */}
          <div className="lg:col-span-5 bg-[#1c1d22] border border-[#2a2c31] overflow-hidden flex flex-col justify-between text-[#f7f6f2] p-8">
            <div className="space-y-4">
              <div className="text-xs text-[#c2593f] uppercase font-semibold tracking-wider">
                Field Installation Standards
              </div>
              <h4 className="font-serif-display text-xl text-[#f7f6f2]">
                Thermal Integrity & Refrigerant Efficiency
              </h4>
              <p className="text-xs text-[#a3a199] leading-relaxed">
                Installed with zero tolerance for thermal leakage under Oman's 50°C summer ambients. Built for government defense depots, food distribution, and pharmaceutical warehouses.
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-[#2a2c31] text-xs text-[#a3a199] space-y-2.5">
              <div className="flex justify-between">
                <span>Seal Type:</span>
                <span className="text-[#f7f6f2] font-medium">Hermetic Magnetic Gasket</span>
              </div>
              <div className="flex justify-between">
                <span>Insulation:</span>
                <span className="text-[#f7f6f2] font-medium">High-density Polyurethane (PIR/PUR)</span>
              </div>
              <div className="flex justify-between">
                <span>Key Deployment:</span>
                <span className="text-[#c2593f] font-medium">Royal Oman Police (Seeb Facility)</span>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Secondary Technical Capabilities in Human Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryServices.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-[#dedcd3] p-7 flex flex-col justify-between hover:border-[#141518] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#dedcd3] pb-3 mb-4">
                  <span className="text-xs font-semibold text-[#78766f] capitalize">
                    {service.category}
                  </span>
                  {service.badge && (
                    <span className="text-[11px] text-[#c2593f] uppercase font-bold tracking-wide">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-serif-display text-xl font-bold text-[#141518] mb-2">
                  {service.title}
                </h3>

                <p className="text-xs text-[#57595d] leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-[#f0eee6]">
                  {service.highlights.slice(0, 3).map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#2d3036]">
                      <span className="text-[#c2593f]">•</span>
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-[#dedcd3] flex items-center justify-between">
                <button
                  onClick={() => setSelectedServiceModal(service)}
                  className="text-xs font-semibold text-[#57595d] hover:text-[#141518] cursor-pointer"
                >
                  View Details
                </button>

                <button
                  onClick={() => handleRequestQuote(service.title)}
                  className="px-3.5 py-1.5 border border-[#141518] hover:bg-[#141518] hover:text-white text-[#141518] text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
                >
                  Request Quote →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
