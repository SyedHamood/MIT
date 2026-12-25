import React from 'react';
import { CASE_STUDIES } from '../data/initialData';
import { useApp } from '../context/AppContext';
import { ArrowUpRight } from 'lucide-react';

export const CaseStudiesSection: React.FC = () => {
  const { setActiveServiceForQuote } = useApp();

  const handleInquire = (title: string) => {
    setActiveServiceForQuote(`Case Study Reference: ${title}`);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="case-studies" className="relative bg-[#f7f6f2] py-20 sm:py-28 border-b border-[#dedcd3] overflow-hidden">
      {/* Subtle Architectural Drafting Grid */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#141518 1px, transparent 1px), linear-gradient(90deg, #141518 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#dedcd3]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold">
              Proven Track Record
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#141518]">
              Our Work Speaks for Itself
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#57595d] max-w-md leading-relaxed">
            Documented impact, rigorous adherence to standards, and verified efficiency gains across Oman.
          </p>
        </div>

        {/* Project Case Studies Layout */}
        <div className="space-y-8">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="bg-white border border-[#dedcd3] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:border-[#141518] transition-colors"
            >
              {/* Left Column: Client & Impact */}
              <div className="lg:col-span-4 space-y-4 lg:border-r lg:border-[#dedcd3] lg:pr-8">
                <div className="text-xs text-[#c2593f] font-bold uppercase tracking-wider">
                  {study.sector}
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[#78766f] font-semibold uppercase">Client</div>
                  <div className="font-serif-display text-xl sm:text-2xl font-bold text-[#141518]">
                    {study.client}
                  </div>
                </div>

                <div className="p-4 bg-[#f7f6f2] border border-[#dedcd3] space-y-1">
                  <div className="text-xs uppercase text-[#78766f] font-medium">Documented Result</div>
                  <div className="text-2xl font-bold text-[#c2593f]">
                    {study.highlightMetric}
                  </div>
                  <div className="text-xs text-[#57595d]">
                    {study.metricDescription}
                  </div>
                </div>
              </div>

              {/* Right Column: Case Details & Deliverables */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#141518] mb-3">
                    {study.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3d4046] leading-relaxed">
                    {study.overview}
                  </p>
                </div>

                {/* Key Achievements */}
                <div className="space-y-2 pt-2 border-t border-[#dedcd3]">
                  <div className="text-xs uppercase tracking-wider text-[#78766f] font-bold">
                    Contractual Deliverables & Execution Standards
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#141518]">
                    {study.keyAchievements.map((ach, i) => {
                      const colonIdx = ach.indexOf(':');
                      if (colonIdx !== -1) {
                        const lead = ach.substring(0, colonIdx);
                        const rest = ach.substring(colonIdx + 1);
                        return (
                          <div key={i} className="flex items-start gap-2 bg-[#f7f6f2] p-2.5 border border-[#dedcd3]">
                            <span className="text-[#c2593f] font-bold text-xs">→</span>
                            <div>
                              <strong className="text-[#141518] font-bold block sm:inline mr-1">{lead}:</strong>
                              <span className="text-[#4a4d53]">{rest}</span>
                            </div>
                          </div>
                        );
                      }
                      return (
                        <div key={i} className="flex items-start gap-2 bg-[#f7f6f2] p-2.5 border border-[#dedcd3]">
                          <span className="text-[#c2593f] font-bold text-xs">—</span>
                          <span>{ach}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-[#f0eee6]">
                  <span className="text-xs text-[#78766f] font-medium">
                    Status: Successfully Completed & Fully Operational
                  </span>

                  <button
                    onClick={() => handleInquire(study.title)}
                    className="text-xs uppercase tracking-wider font-bold text-[#141518] hover:text-[#c2593f] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Request Similar Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
