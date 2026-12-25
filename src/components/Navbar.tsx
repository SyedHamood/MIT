import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { COMPANY_CONTACT } from '../data/initialData';
import { 
  Phone, 
  Menu, 
  X, 
  ExternalLink,
  LogIn, 
  LogOut,
  ArrowUpRight
} from 'lucide-react';

interface NavItem {
  label: string;
  fullLabel: string;
  href: string;
  isBMS?: boolean;
}

export const Navbar: React.FC = () => {
  const { currentUser, logout, openPortalInNewTab, setIsAuthModalOpen, setAuthModalMode } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavItem[] = [
    { label: 'Services', fullLabel: 'Engineering Services', href: '#services' },
    { label: 'BMS', fullLabel: 'BMS Automation', href: '#bms-automation', isBMS: true },
    { label: 'Why Us', fullLabel: 'Why Choose Us', href: '#why-us' },
    { label: 'Projects', fullLabel: 'Case Studies', href: '#case-studies' },
    { label: 'Efficiency', fullLabel: 'Sustainability & Efficiency', href: '#sustainability' },
    { label: 'Team', fullLabel: 'Leadership Team', href: '#team' },
    { label: 'Contact', fullLabel: 'Contact & Inquiries', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <header className={`sticky top-0 z-40 w-full max-w-full overflow-x-clip transition-all duration-200 border-b ${
      isScrolled 
        ? 'bg-[#f7f6f2]/95 backdrop-blur-md border-[#dedcd3] py-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]' 
        : 'bg-[#f7f6f2] border-[#dedcd3] py-3'
    }`}>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Architectural Brand Monogram - Compact & Responsive */}
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2 sm:gap-2.5 focus:outline-none group shrink-0 min-w-0"
          >
            <div className="relative w-8 h-8 bg-[#141518] text-[#f7f6f2] flex items-center justify-center font-bold text-xs tracking-wider border border-[#141518] group-hover:border-[#c2593f] transition-colors shrink-0">
              <span>MIT</span>
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[#c2593f]"></span>
            </div>
            
            <div className="flex flex-col truncate">
              <span className="font-serif-display font-bold text-sm sm:text-base tracking-tight text-[#141518] group-hover:text-[#c2593f] transition-colors leading-tight truncate">
                Modern Integrated Trading <span className="hidden sm:inline">L.L.C.</span>
              </span>
              <span className="text-[9px] uppercase tracking-wider text-[#57595d] font-medium hidden md:inline truncate">
                Technical Services • Muscat, Oman
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links - Compact & Streamlined */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2.5 2xl:gap-4">
            {navLinks.map((link) => {
              const isBMS = link.isBMS;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-[11px] xl:text-xs font-semibold transition-colors whitespace-nowrap tracking-wide flex items-center gap-1 px-1.5 py-1 ${
                    isBMS
                      ? 'text-[#c2593f] font-bold bg-[#c2593f]/10 border border-[#c2593f]/30 hover:bg-[#c2593f] hover:text-white'
                      : 'text-[#2d3036] hover:text-[#c2593f]'
                  }`}
                >
                  {isBMS && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                  <span>{link.label}</span>
                  {isBMS && (
                    <span className="text-[8px] uppercase font-bold tracking-wider px-1 bg-[#c2593f] text-white hidden xl:inline">
                      Flagship
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls - Compact & Tight */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
            {/* Direct Phone */}
            <a
              href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#141518] hover:text-[#c2593f] border border-[#dedcd3] bg-white hover:border-[#c2593f] transition whitespace-nowrap"
              title={`Call: ${COMPANY_CONTACT.phone}`}
            >
              <Phone className="w-3 h-3 text-[#c2593f]" />
              <span className="hidden xl:inline text-[11px]">{COMPANY_CONTACT.phone}</span>
            </a>

            {/* Portal Button: ONLY APPEARS WHEN AN ADMIN IS LOGGED IN */}
            {isAdmin && (
              <button
                onClick={openPortalInNewTab}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-[#c2593f] hover:bg-[#a8472f] text-white transition cursor-pointer whitespace-nowrap shadow-xs"
                title="Open Admin Portal in a new tab"
              >
                <span>Portal</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}

            {/* Authentication Control */}
            {currentUser ? (
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-medium text-[#141518] bg-[#eceae3] px-2 py-0.5 border border-[#dedcd3]">
                  {currentUser.name.split(' ')[0]}
                </span>
                <button
                  onClick={logout}
                  className="p-1 text-[#57595d] hover:text-[#c2593f] transition cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setAuthModalMode('login');
                  setIsAuthModalOpen(true);
                }}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#141518] hover:text-[#c2593f] transition cursor-pointer whitespace-nowrap"
              >
                <LogIn className="w-3 h-3 text-[#78766f]" />
                <span>Sign In</span>
              </button>
            )}

            {/* Inquire CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f7f6f2] bg-[#141518] hover:bg-[#c2593f] transition cursor-pointer whitespace-nowrap"
            >
              <span>Get Quote</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="flex items-center gap-1.5 lg:hidden shrink-0">
            <a
              href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
              className="p-1.5 text-[#141518] hover:text-[#c2593f] border border-[#dedcd3] bg-white transition"
              title="Call Us"
            >
              <Phone className="w-3.5 h-3.5 text-[#c2593f]" />
            </a>

            {isAdmin && (
              <button
                onClick={openPortalInNewTab}
                className="px-2 py-1 text-[11px] font-semibold bg-[#c2593f] text-white inline-flex items-center gap-1"
                title="Admin Portal"
              >
                <span>Portal</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#141518] hover:bg-[#eceae3] border border-[#dedcd3] focus:outline-none cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4 text-[#141518]" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#dedcd3] bg-[#f7f6f2] px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isBMS = link.isBMS;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 text-xs font-medium transition flex items-center justify-between ${
                    isBMS 
                      ? 'bg-[#c2593f]/10 text-[#c2593f] font-bold border border-[#c2593f]/30' 
                      : 'text-[#141518] hover:text-[#c2593f] hover:bg-[#eceae3]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isBMS && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                    <span>{link.fullLabel}</span>
                  </span>
                  {isBMS && (
                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-[#c2593f] text-white">
                      Flagship Feature
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-[#dedcd3] flex flex-col gap-2">
            <a
              href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#141518] bg-white border border-[#dedcd3]"
            >
              <Phone className="w-3.5 h-3.5 text-[#c2593f]" />
              <span>Call: {COMPANY_CONTACT.phone}</span>
            </a>

            {isAdmin ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openPortalInNewTab();
                }}
                className="flex items-center justify-center gap-2 py-2 text-xs font-semibold bg-[#c2593f] text-white cursor-pointer"
              >
                <span>Admin Management Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            ) : currentUser ? (
              <button
                onClick={logout}
                className="flex items-center justify-center gap-2 py-2 text-xs font-medium text-[#57595d] hover:text-[#c2593f] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out ({currentUser.name})</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthModalMode('login');
                  setIsAuthModalOpen(true);
                }}
                className="flex items-center justify-center gap-2 py-2 text-xs font-semibold bg-[#141518] text-white cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In to Account</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
