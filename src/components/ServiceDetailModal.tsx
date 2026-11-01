import React from 'react';
import { useApp } from '../context/AppContext';
import { X, ArrowUpRight } from 'lucide-react';

export const ServiceDetailModal: React.FC = () => {
  const { selectedServiceModal, setSelectedServiceModal, setActiveServiceForQuote } = useApp();

  if (!selectedServiceModal) return null;

  const handleRequestQuote = () => {
    setActiveServiceForQuote(selectedServiceModal.title);
    setSelectedServiceModal(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 flex items-center justify-center bg-[#141518]/85 backdrop-blur-xs min-h-screen">
      <div 
        className="w-full max-w-xl my-auto max-h-[85vh] overflow-y-auto overscroll-contain bg-[#f7f6f2] border border-[#dedcd3] p-8 shadow-2xl text-[#141518]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="pb-5 border-b border-[#dedcd3] flex items-start justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold">
              Technical Specification • {selectedServiceModal.category}
            </span>
            <h3 className="font-serif-display text-2xl font-bold text-[#141518] mt-1">
              {selectedServiceModal.title}
            </h3>
          </div>

          <button
            onClick={() => setSelectedServiceModal(null)}
            className="p-1.5 text-[#57595d] hover:text-[#141518] hover:bg-[#eceae3] transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-6 space-y-6 text-xs text-[#3d4046]">
          <div>
            <h4 className="text-xs uppercase font-bold text-[#141518] mb-1.5 tracking-wide">
              Scope of Engineering
            </h4>
            <p className="leading-relaxed">
              {selectedServiceModal.fullDesc}
            </p>
          </div>

          {/* Specifications */}
          <div className="p-4 bg-white border border-[#dedcd3] space-y-2">
            <h4 className="text-xs uppercase font-bold text-[#141518] tracking-wide">
              Technical Operating Parameters
            </h4>
            <ul className="space-y-1.5">
              {selectedServiceModal.specifications.map((spec, i) => (
                <li key={i} className="flex items-start gap-2 text-[#141518]">
                  <span className="text-[#c2593f] font-bold">→</span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Highlights */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-bold text-[#141518] tracking-wide">
              Standard Inclusions & Safeguards
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {selectedServiceModal.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-[#3d4046]">
                  <span className="text-[#c2593f]">•</span>
                  <span className="truncate">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-5 border-t border-[#dedcd3] flex items-center justify-between gap-3">
          <button
            onClick={() => setSelectedServiceModal(null)}
            className="text-xs font-semibold text-[#57595d] hover:text-[#141518] cursor-pointer uppercase"
          >
            Dismiss
          </button>

          <button
            onClick={handleRequestQuote}
            className="px-5 py-2.5 bg-[#141518] hover:bg-[#c2593f] text-[#f7f6f2] text-xs uppercase tracking-wider font-semibold transition cursor-pointer inline-flex items-center gap-1.5"
          >
            <span>Request Quotation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
