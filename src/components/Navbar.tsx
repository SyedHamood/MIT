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

  const navLinks = [
    { label: 'Capabilities', href: '#services' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Sustainability', href: '#sustainability' },
    { label: 'Leadership', href: '#team' },
    { label: 'Contact', href: '#contact' },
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
    <header className={`sticky top-0 z-40 transition-all duration-200 border-b ${
      isScrolled 
        ? 'bg-[#f7f6f2]/95 backdrop-blur-md border-[#dedcd3] py-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)]' 
        : 'bg-[#f7f6f2] border-[#dedcd3] py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Architectural Brand Monogram - Modern & Clean */}
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-3.5 focus:outline-none group"
          >
            <div className="relative w-9 h-9 bg-[#141518] text-[#f7f6f2] flex items-center justify-center font-bold text-xs tracking-wider border border-[#141518] group-hover:border-[#c2593f] transition-colors">
              <span>MIT</span>
              {/* Terracotta architectural corner tick */}
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#c2593f]"></span>
            </div>
            
            <div className="flex flex-col">
              <span className="font-serif-display font-bold text-base sm:text-lg tracking-tight text-[#141518] group-hover:text-[#c2593f] transition-colors leading-tight">
                Modern Integrated Trading
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#57595d] font-medium">
                Technical Services • Muscat, Oman
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-semibold text-[#2d3036] hover:text-[#c2593f] transition-colors whitespace-nowrap tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Direct Phone */}
            <a
              href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141518] hover:text-[#c2593f] border border-[#dedcd3] bg-white hover:border-[#c2593f] transition whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#c2593f]" />
              <span>{COMPANY_CONTACT.phone}</span>
            </a>

            {/* Portal Button: ONLY APPEARS WHEN AN ADMIN IS LOGGED IN */}
            {isAdmin && (
              <button
                onClick={openPortalInNewTab}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#c2593f] hover:bg-[#a8472f] text-white transition cursor-pointer whitespace-nowrap shadow-xs"
                title="Open Admin Portal in a new tab"
              >
                <span>Admin Portal</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}

            {/* Authentication Control */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#141518] bg-[#eceae3] px-2.5 py-1 border border-[#dedcd3]">
                  {currentUser.name.split(' ')[0]} ({currentUser.role})
                </span>
                <button
                  onClick={logout}
                  className="p-1.5 text-[#57595d] hover:text-[#c2593f] transition cursor-pointer"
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141518] hover:text-[#c2593f] transition cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-[#78766f]" />
                <span>Sign In</span>
              </button>
            )}

            {/* Inquire CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-[#f7f6f2] bg-[#141518] hover:bg-[#c2593f] transition cursor-pointer whitespace-nowrap"
            >
              <span>Request Quotation</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            {isAdmin && (
              <button
                onClick={openPortalInNewTab}
                className="px-2.5 py-1 text-xs font-semibold bg-[#c2593f] text-white inline-flex items-center gap-1"
              >
                <span>Portal</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#141518] hover:bg-[#eceae3] border border-[#dedcd3] focus:outline-none cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#dedcd3] bg-[#f7f6f2] px-4 pt-4 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-2 text-xs font-medium text-[#141518] hover:text-[#c2593f] hover:bg-[#eceae3] transition flex items-center justify-between"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#dedcd3] flex flex-col gap-2">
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
                <span>Admin Portal</span>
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
