import React from 'react';
import { COMPANY_CONTACT } from '../data/initialData';
import { useApp } from '../context/AppContext';
import { ArrowUp, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { currentUser, openPortalInNewTab } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <footer className="bg-[#141518] text-[#a3a199] pt-16 pb-12 border-t border-[#2a2c31] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Prominent Direct Communication Bar */}
        <div className="p-8 border border-[#2a2c31] bg-[#1a1c20] grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <div className="text-[11px] text-[#c2593f] uppercase font-semibold tracking-wider">
              Direct Telephone & WhatsApp
            </div>
            <a 
              href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
              className="text-base font-bold text-[#f7f6f2] hover:text-[#c2593f] block mt-1 transition"
            >
              {COMPANY_CONTACT.phone}
            </a>
            <div className="text-xs text-[#78766f]">{COMPANY_CONTACT.leader} (24/7 Response)</div>
          </div>

          <div className="space-y-1">
            <div className="text-[11px] text-[#c2593f] uppercase font-semibold tracking-wider">
              Formal Inquiries & RFQs
            </div>
            <a 
              href={`mailto:${COMPANY_CONTACT.email}`}
              className="text-sm font-semibold text-[#f7f6f2] hover:text-[#c2593f] block mt-1 transition truncate"
            >
              {COMPANY_CONTACT.email}
            </a>
            <div className="text-xs text-[#78766f]">Engineering & Technical Quotations</div>
          </div>

          <div className="space-y-1">
            <div className="text-[11px] text-[#c2593f] uppercase font-semibold tracking-wider">
              Operations Center
            </div>
            <div className="text-xs font-medium text-[#f7f6f2] mt-1 leading-snug">
              {COMPANY_CONTACT.address}
            </div>
            <div className="text-xs text-[#78766f] mt-0.5">{COMPANY_CONTACT.workingHours}</div>
          </div>
        </div>

        {/* Links & Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Col 1: MIT Brand Overview */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#f7f6f2]">
              <span className="w-6 h-6 bg-[#f7f6f2] text-[#141518] font-bold text-xs flex items-center justify-center">
                MIT
              </span>
              <span className="font-serif-display font-bold text-sm tracking-tight">
                Modern Integrated Trading
              </span>
            </div>
            <p className="text-[#78766f] leading-relaxed text-xs">
              Specialized technical services provider based in Muscat, Sultanate of Oman. Focusing on turnkey cold room construction, commercial refrigeration, electrical maintenance, and plumbing solutions.
            </p>
          </div>

          {/* Col 2: Capabilities */}
          <div className="space-y-2">
            <div className="font-bold text-[#f7f6f2] text-xs uppercase tracking-wider">
              Technical Divisions
            </div>
            <ul className="space-y-1.5 text-[#a3a199]">
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-[#f7f6f2] transition">
                  Cold Room Solutions & Construction
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-[#f7f6f2] transition">
                  Electrical Maintenance & Diagnostics
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-[#f7f6f2] transition">
                  Commercial Plumbing & Fluids
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-[#f7f6f2] transition">
                  Kitchen Equipments & Culinary Cold
                </a>
              </li>
              <li>
                <a href="#sustainability" onClick={(e) => handleNavClick(e, '#sustainability')} className="hover:text-[#f7f6f2] transition">
                  Sustainable Solutions & Telemetry
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Clients */}
          <div className="space-y-2">
            <div className="font-bold text-[#f7f6f2] text-xs uppercase tracking-wider">
              Institutional Partners
            </div>
            <ul className="space-y-1.5 text-[#78766f]">
              <li>Royal Oman Police</li>
              <li>Oman Royal Air Force (RAFO)</li>
              <li>Army Units Across Oman</li>
              <li>Zawawi Group</li>
              <li>Mohsin Haider Darwish (MHD)</li>
              <li>Shah Nagardas</li>
              <li>Omnivest Group</li>
            </ul>
          </div>

          {/* Col 4: Official Registrations & Admin Portal */}
          <div className="space-y-3 text-xs">
            <div className="font-bold text-[#f7f6f2] text-xs uppercase tracking-wider">
              Official Registrations
            </div>
            <div className="space-y-1 text-[#78766f]">
              <div>CR Number: <span className="text-[#a3a199]">{COMPANY_CONTACT.crNumber}</span></div>
              <div>VAT Number: <span className="text-[#a3a199]">{COMPANY_CONTACT.taxRegistrationNumber}</span></div>
              <div>Chamber: <span className="text-[#a3a199]">{COMPANY_CONTACT.chamberOfCommerce}</span></div>
            </div>

            {/* ONLY DISPLAYED IF ADMIN IS LOGGED IN */}
            {isAdmin && (
              <button
                onClick={openPortalInNewTab}
                className="inline-flex items-center gap-1.5 text-white bg-[#c2593f] hover:bg-[#a8472f] px-3.5 py-1.5 font-semibold text-xs uppercase tracking-wider transition cursor-pointer mt-2"
              >
                <span>Admin Portal</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#2a2c31] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78766f]">
          <div>
            © {new Date().getFullYear()} Modern Integrated Trading. Technical Services Provider • Muscat, Sultanate of Oman.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-[#a3a199] hover:text-[#f7f6f2] cursor-pointer transition uppercase text-xs"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
