import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CORE_SERVICES } from '../data/initialData';
import { 
  ArrowUpRight, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  Wrench, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Wind,
  Flame,
  Check
} from 'lucide-react';

interface ACChoice {
  id: string;
  name: string;
  shortLabel: string;
  category: string;
  capacity: string;
  image: string;
  tagline: string;
  description: string;
  keySpecs: string[];
  bestFor: string;
  badge: string;
}

const AC_CHOICES: ACChoice[] = [
  {
    id: 'split-ac',
    name: 'Split Air Conditioners (Wall & Concealed)',
    shortLabel: 'Split AC Units',
    category: 'Residential & Light Commercial',
    capacity: '1.5 Ton to 3.0 Ton (18K – 36K BTU)',
    image: '/assets/images/ac_split_unit_1794226260806.jpg',
    tagline: 'High-EER Tropical Rotary & Piston Compressors',
    description: 'Precision indoor evaporators with heavy-duty outdoor condensing units engineered specifically for Oman villas, apartments, retail shops, and corporate offices.',
    keySpecs: [
      'Capacities Available: 1.5T (18,000 BTU), 2.0T (24,000 BTU), 2.5T & 3.0T (36,000 BTU)',
      'Compressor Class: Heavy-duty tropical piston & rotary rated for 50°C+ summer heat',
      'Turnkey Delivery: Site sizing audit, copper piping, vacuum purge & certified gas charge',
      'Warranty & Protection: Official compressor manufacturer warranty & quarterly AMC plans'
    ],
    bestFor: 'Villas, private homes, executive offices, clinics & retail stores',
    badge: 'Best for Residences & Offices'
  },
  {
    id: 'package-ac',
    name: 'Rooftop Package Units & Central Chillers',
    shortLabel: 'Package Units',
    category: 'Heavy Commercial & Industrial',
    capacity: '5.0 Ton to 50+ Ton Modular Units',
    image: '/assets/images/ac_package_unit_1794226261838.jpg',
    tagline: 'All-In-One Ducted Rooftop Climate Plants',
    description: 'Heavy-duty single-package cooling systems installed on roofs or plant spaces, delivering high-volume air distribution through galvanized iron (GI) ducting.',
    keySpecs: [
      'Industrial Sizing: 5 Ton, 10 Ton, 15 Ton, 25 Ton up to 50+ Ton modular multi-compressor banks',
      'Ductwork Interface: Seamless connection to Galvanized Iron (GI) & Pre-Insulated (PI) runs',
      'Intelligent Controls: Multi-stage scroll compressors, economizers & automated thermal staging',
      'Maintenance Regimen: Scheduled quarterly belt tensioning, filter changeouts & coil washes'
    ],
    bestFor: 'Commercial complexes, shopping centers, warehouses, government ministry buildings',
    badge: 'Heavy Commercial & Malls'
  },
  {
    id: 'cassette-ac',
    name: 'Ceiling Cassette Air Conditioners',
    shortLabel: 'Cassette ACs',
    category: 'Architectural & Retail Showrooms',
    capacity: '2.0 Ton to 4.5 Ton Flush Mount',
    image: '/assets/images/ac_cassette_unit_1794226262176.jpg',
    tagline: '4-Way Flush Ceiling Air Distribution',
    description: 'Sleek architectural units mounted flush with false ceiling grids, providing uniform 360-degree draft-free airflow with integrated condensate lift pumps.',
    keySpecs: [
      'Ceiling Sizing: 2.0T, 2.5T, 3.0T, 4.0T and 4.5T ceiling flush mount configurations',
      'Airflow Dynamics: 4-way independent motor louvers for uniform temperature distribution',
      'Drainage System: Built-in 750mm high-head condensate drain lift pump preventing leaks',
      'Aesthetic Cleanliness: Minimalist architectural fascia panel blending into corporate grid ceilings'
    ],
    bestFor: 'Showrooms, conference halls, fine dining restaurants, banks & boardrooms',
    badge: 'Architectural Ceiling Flush'
  },
  {
    id: 'amc-contracts',
    name: 'Annual Maintenance Contracts (AMC Plans)',
    shortLabel: 'AMC Contracts',
    category: 'Preventative & Operational Retainer',
    capacity: 'Quarterly & Bi-Monthly Retainers',
    image: '/assets/images/service_hvac_ac_vent_1794226258280.jpg',
    tagline: 'Comprehensive Preventative Servicing & Priority 24/7 Dispatch',
    description: 'Structured preventative agreements that prevent sudden cooling breakdowns in peak summer, extend compressor operational life, and cut facility electrical power draw.',
    keySpecs: [
      'Chemical Coil Washes: High-pressure environmentally-safe fin cleansing eliminating dirt buildup',
      'Gas Pressure Calibration: Refrigerant leak checks and gas top-up (R410A / R22 / R32)',
      'Electrical Diagnostics: Contactor points, capacitors, and running current draw tests',
      'Guaranteed Rapid SLA: Priority rapid on-site dispatch across Muscat for active contract holders'
    ],
    bestFor: 'Building caretakers, commercial plazas, villa compounds, government sites',
    badge: 'Preventative Zero-Breakdown'
  },
  {
    id: 'chiller-overhauls',
    name: 'Compressor Diagnostics & Emergency Overhauls',
    shortLabel: 'Compressor Triage',
    category: 'Emergency 24/7 Breakdown Service',
    capacity: 'All AC Makes & Tonnages',
    image: '/assets/images/service_appliances_1794226263321.jpg',
    tagline: '24/7 Rapid Triage for Seized, Burnt or Leaking Units',
    description: 'On-demand mechanical and electrical triage. We isolate burnt windings, repair valve plates, purge contaminated oil, and replace faulty capacitors and fan motors.',
    keySpecs: [
      'Rapid Diagnostics: Digital manifold testing, micron vacuum verification & infrared scanning',
      'Refrigerant Recharge: Certified pressure-balanced gas charging (R410A, R22, R32, R134a)',
      'Motor & Fan Rebuilds: Condenser fan motor replacement, bearing lubrication & blade balancing',
      'Emergency Dispatch: Immediate mobile technical squad dispatched across Muscat'
    ],
    bestFor: 'Sudden AC failure, compressor tripping, strange noise, weak cooling, electrical burnout',
    badge: 'Emergency 24/7 Triage'
  }
];

export const ServicesSection: React.FC = () => {
  const { setActiveServiceForQuote } = useApp();
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);
  const [activeACIndex, setActiveACIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  const toggleExpand = (id: string) => {
    setExpandedServiceId(prev => (prev === id ? null : id));
  };

  const handleRequestQuote = (serviceTitle: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveServiceForQuote(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // AC configuration selector controls
  const handleNextAC = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveACIndex(prev => (prev + 1) % AC_CHOICES.length);
      setIsTransitioning(false);
    }, 120);
  };

  const handlePrevAC = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveACIndex(prev => (prev - 1 + AC_CHOICES.length) % AC_CHOICES.length);
      setIsTransitioning(false);
    }, 120);
  };

  const selectACIndex = (idx: number) => {
    if (idx === activeACIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveACIndex(idx);
      setIsTransitioning(false);
    }, 120);
  };

  // Helper to highlight bold keyword lead-ins before colons
  const renderLeadText = (text: string, isDark: boolean = false) => {
    const colonIndex = text.indexOf(':');
    if (colonIndex !== -1) {
      const lead = text.substring(0, colonIndex);
      const rest = text.substring(colonIndex + 1);
      return (
        <span>
          <strong className={`font-bold ${isDark ? 'text-[#f7f6f2]' : 'text-[#141518]'}`}>
            {lead}:
          </strong>
          <span className={isDark ? 'text-[#ccc9bf]' : 'text-[#4a4d53]'}>{rest}</span>
        </span>
      );
    }
    return <span>{text}</span>;
  };

  const currentACChoice = AC_CHOICES[activeACIndex];

  // Primary HVAC service definition
  const hvacService = CORE_SERVICES.find(s => s.id === 'hvac-air-conditioning') || CORE_SERVICES[0];

  // Major primary engineering divisions (Cold Room, Ducting, Cladding, and BMS Automation)
  const majorTechnicalServices = CORE_SERVICES.filter(
    s => s.id === 'cold-room-solutions' || s.id === 'ducting-partition' || s.id === 'cladding-insulation' || s.id === 'bms-automation'
  );

  // Compact / smaller support services (Appliances, Electrical, Plumbing, Kitchen, Sustainability)
  const smallerServices = CORE_SERVICES.filter(s => s.isSmallerService);

  return (
    <section id="services" className="relative bg-[#f7f6f2] py-20 sm:py-28 border-b border-[#dedcd3] overflow-hidden">
      
      {/* Subtle Engineering Drafting Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#141518 1px, transparent 1px), linear-gradient(90deg, #141518 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Main Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#dedcd3]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold block">
              Core Technical Capabilities
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#141518]">
              Engineering Divisions & Services
            </h2>
          </div>
          <div className="max-w-md space-y-1">
            <div className="text-xs uppercase tracking-wider font-bold text-[#c2593f] flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#c2593f]"></span>
              <span>Smooth Animated Accordion • Click to Expand Any Division</span>
            </div>
            <p className="text-xs sm:text-sm text-[#57595d] leading-relaxed">
              Explore our primary HVAC & air conditioning solutions, industrial cold rooms, certified ducting, cladding, and mechanical-electrical maintenance across Oman.
            </p>
          </div>
        </div>

        {/* =========================================================================
            PROMINENT HVAC SECTION HEADING & VISUAL EQUIPMENT SHOWCASE (WHAT WE SELL)
           ========================================================================= */}
        <div className="mb-14">
          
          {/* Prominent Architectural Header with High-Impact Equipment Gallery */}
          <div className="border-2 border-[#141518] bg-[#141518] text-[#f7f6f2] shadow-md overflow-hidden">
            
            {/* Top Bar with Clear High-Priority Label */}
            <div className="px-6 py-4 border-b border-[#2a2c31] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="px-2.5 py-1 bg-[#c2593f] text-white text-[11px] font-bold uppercase tracking-wider shrink-0">
                  Top Priority Division
                </span>
                <span className="font-serif-display text-xl sm:text-2xl font-bold text-white tracking-wide">
                  HVAC & Air Conditioning Solutions
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#a3a199]">
                <Wind className="w-4 h-4 text-[#c2593f]" />
                <span className="font-semibold text-white">Full Turnkey Supply, Installation & AMC</span>
              </div>
            </div>

            {/* VISUAL EQUIPMENT GALLERY: What We Sell At A Glance (Images Front & Center) */}
            <div className="p-6 sm:p-8 bg-[#181a1e]">
              <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#c2593f]">
                  Equipment We Sell, Install & Service Across Oman:
                </span>
                <span className="text-[11px] text-[#a3a199]">
                  Residential Villas • Commercial Malls • Healthcare • Ministry Facilities
                </span>
              </div>

              {/* 5 Clear Visual Photo Cards of All Core AC Divisions */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {AC_CHOICES.map((choice, idx) => {
                  const capacityBadge = 
                    idx === 0 ? "1.5T – 3.0T" :
                    idx === 1 ? "5T – 50+ Ton" :
                    idx === 2 ? "2.0T – 4.5T" :
                    idx === 3 ? "Quarterly AMC" :
                    "24/7 Breakdown";

                  const shortDesc =
                    idx === 0 ? "Wall & concealed tropical rotary" :
                    idx === 1 ? "Central ducted rooftop chillers" :
                    idx === 2 ? "4-way architectural flush ceiling" :
                    idx === 3 ? "Chemical coil wash & audits" :
                    "Emergency diagnostics & overhauls";

                  return (
                    <div 
                      key={choice.id}
                      onClick={() => selectACIndex(idx)}
                      className={`relative overflow-hidden border p-3 bg-[#202228] transition-all cursor-pointer group flex flex-col justify-between ${
                        activeACIndex === idx ? "border-[#c2593f] ring-2 ring-[#c2593f]/40 bg-[#252830]" : "border-[#2e3138] hover:border-white/40"
                      }`}
                    >
                      <div>
                        <div className="relative h-28 w-full overflow-hidden bg-black mb-2.5">
                          <img 
                            src={choice.image} 
                            alt={choice.name} 
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = "/assets/images/service_hvac_ac_vent_1794226258280.jpg";
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                          />
                          <span className={`absolute top-1.5 left-1.5 text-white text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-wide ${
                            idx === 3 || idx === 4 ? "bg-[#c2593f]" : "bg-black/80"
                          }`}>
                            {capacityBadge}
                          </span>
                        </div>
                        <h4 className="font-bold text-xs text-white group-hover:text-[#c2593f] transition leading-tight">
                          {choice.shortLabel}
                        </h4>
                      </div>
                      <p className="text-[11px] text-[#a3a199] mt-1 line-clamp-1">
                        {shortDesc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* =========================================================================
                INTERACTIVE AC CONFIGURATION SELECTOR (HIGHLIGHT SPECIFIC DETAILS)
               ========================================================================= */}
            <div className="p-6 sm:p-8 bg-[#141518] border-t border-[#2a2c31]">
              
              {/* Configuration Controls Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#2a2c31]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#c2593f] flex items-center justify-center text-white">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#c2593f] tracking-wider block">
                      AC System Configuration Selector
                    </span>
                    <span className="font-serif-display text-base sm:text-lg font-bold text-white">
                      Select & Compare Technical Specifications
                    </span>
                  </div>
                </div>

                {/* Configuration Tabs + Arrow Steppers */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevAC}
                    className="p-2 border border-[#2a2c31] bg-[#1a1c20] hover:bg-[#c2593f] hover:border-[#c2593f] text-white transition cursor-pointer"
                    aria-label="Previous AC configuration"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {AC_CHOICES.map((choice, idx) => (
                      <button
                        key={choice.id}
                        onClick={() => selectACIndex(idx)}
                        className={`px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer border ${
                          activeACIndex === idx
                            ? 'bg-[#c2593f] text-white border-[#c2593f]'
                            : 'bg-[#1a1c20] text-[#a3a199] border-[#2a2c31] hover:text-white hover:border-[#57595d]'
                        }`}
                      >
                        <span>{choice.shortLabel}</span>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={handleNextAC}
                    className="p-2 border border-[#2a2c31] bg-[#1a1c20] hover:bg-[#c2593f] hover:border-[#c2593f] text-white transition cursor-pointer"
                    aria-label="Next AC configuration"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* ACTIVE CARD DISPLAY (SMOOTH CARD TRANSITION) */}
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-[#2a2c31] bg-[#1b1d22] p-6 sm:p-8 ${
                isTransitioning ? 'opacity-60' : 'animate-selectorCard'
              }`}>
                
                {/* Left 7 Columns: Highlighted Details & Specifications */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    
                    {/* Category & Badge */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] bg-[#c2593f] text-white font-bold px-2 py-0.5 uppercase tracking-wider">
                        {currentACChoice.badge}
                      </span>
                      <span className="text-[11px] text-[#a3a199] border border-[#2a2c31] px-2 py-0.5 bg-[#141518]">
                        Capacity: <strong className="text-white">{currentACChoice.capacity}</strong>
                      </span>
                      <span className="text-[11px] text-[#a3a199] border border-[#2a2c31] px-2 py-0.5 bg-[#141518]">
                        Sector: <strong className="text-white">{currentACChoice.category}</strong>
                      </span>
                    </div>

                    <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                      {currentACChoice.name}
                    </h3>

                    <div className="p-2.5 bg-[#141518] border-l-2 border-[#c2593f] text-xs font-semibold text-[#f7f6f2]">
                      {currentACChoice.tagline}
                    </div>

                    <p className="text-xs sm:text-sm text-[#ccc9bf] leading-relaxed">
                      {currentACChoice.description}
                    </p>

                    {/* Scannable Bullet Specs with Bold Lead-Ins */}
                    <div className="space-y-2 pt-2 border-t border-[#2a2c31]">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-[#c2593f] block">
                        Technical Capabilities & Deliverables:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {currentACChoice.keySpecs.map((spec, i) => (
                          <div key={i} className="flex items-start gap-2 bg-[#141518] p-2.5 border border-[#2a2c31]">
                            <Check className="w-3.5 h-3.5 text-[#c2593f] shrink-0 mt-0.5" />
                            <div className="text-xs leading-snug">
                              {renderLeadText(spec, true)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Best for recommendation */}
                    <div className="text-xs text-[#a3a199] pt-2">
                      <strong className="text-white">Ideal Installation Facilities:</strong> {currentACChoice.bestFor}
                    </div>

                  </div>

                  {/* Direct Action Buttons for this active choice */}
                  <div className="pt-4 mt-2 border-t border-[#2a2c31] flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-[#78766f]">
                      Configuration {activeACIndex + 1} of {AC_CHOICES.length} • Select tabs to compare specifications
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleNextAC}
                        className="px-4 py-2 border border-[#40434b] hover:border-white text-xs text-white font-medium transition cursor-pointer"
                      >
                        Next Configuration
                      </button>

                      <button
                        onClick={(e) => handleRequestQuote(`AC Inquiry: ${currentACChoice.name}`, e)}
                        className="px-5 py-2.5 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
                      >
                        <span>Inquire for {currentACChoice.shortLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>

                {/* Right 5 Columns: Large Highlight Photo with Fallback */}
                <div className="lg:col-span-5 relative overflow-hidden bg-black border border-[#2a2c31] flex flex-col justify-between min-h-[300px]">
                  <img
                    src={currentACChoice.image}
                    alt={currentACChoice.name}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/assets/images/service_hvac_ac_vent_1794226258280.jpg';
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-85 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141518] via-[#141518]/30 to-transparent"></div>

                  <div className="relative z-10 p-4 flex justify-between items-start">
                    <span className="bg-[#141518]/90 text-[#f7f6f2] text-[10px] font-bold px-2 py-1 uppercase tracking-wider border border-[#2a2c31]">
                      Real Equipment Spec
                    </span>
                    <span className="bg-[#c2593f] text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
                      Oman Climate Ready
                    </span>
                  </div>

                  <div className="relative z-10 p-6 bg-gradient-to-t from-[#141518] via-[#141518]/90 to-transparent">
                    <div className="text-xs text-[#c2593f] font-bold uppercase tracking-wider">
                      Turnkey Solution
                    </div>
                    <div className="font-serif-display text-xl font-bold text-white mt-0.5">
                      {currentACChoice.name}
                    </div>
                    <div className="text-xs text-[#a3a199] mt-1">
                      Full supply, copper piping, vacuum check & quarterly AMC available.
                    </div>
                  </div>

                </div>

              </div>

            </div>

            {/* Expand / Collapse Full HVAC Engineering Specifications Trigger */}
            <div className="p-4 bg-[#181a1e] border-t border-[#2a2c31] flex items-center justify-between text-xs">
              <button
                onClick={() => toggleExpand(hvacService.id)}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-[#c2593f] transition cursor-pointer py-1"
              >
                {expandedServiceId === hvacService.id ? (
                  <>
                    <ChevronUp className="w-4 h-4 text-[#c2593f]" />
                    <span>Hide Advanced HVAC Engineering Parameters</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4 text-[#c2593f]" />
                    <span>Expand Advanced Engineering Standards & AMC Scope (Smooth Accordion)</span>
                  </>
                )}
              </button>

              <button
                onClick={(e) => handleRequestQuote(hvacService.title, e)}
                className="text-xs font-bold text-[#c2593f] hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>Request Comprehensive Site Survey</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* SMOOTH ACCORDION GRID: EXPANDED HVAC SPECS */}
            <div className={`accordion-grid ${expandedServiceId === hvacService.id ? 'expanded' : ''}`}>
              <div className="accordion-inner">
                <div className="bg-[#1b1d22] border-t border-[#2a2c31] p-6 sm:p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#ccc9bf]">
                    
                    <div className="space-y-2 border border-[#2a2c31] p-4 bg-[#141518]">
                      <div className="font-bold uppercase tracking-wider text-[#c2593f] flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Supported Sizing & Loads</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#a3a199]">
                        <li>• <strong className="text-white">Wall Split ACs:</strong> 1.5 Ton to 3.0 Ton high-ambient models</li>
                        <li>• <strong className="text-white">Ceiling Cassette Units:</strong> 2.0 Ton to 4.5 Ton 4-way balanced airflow</li>
                        <li>• <strong className="text-white">Ducted Concealed Splits:</strong> Low-decibel corporate installations</li>
                        <li>• <strong className="text-white">Rooftop Package Units:</strong> 5.0 Ton to 50+ Ton central cooling</li>
                      </ul>
                    </div>

                    <div className="space-y-2 border border-[#2a2c31] p-4 bg-[#141518]">
                      <div className="font-bold uppercase tracking-wider text-[#c2593f] flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>AMC Contract Scope</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#a3a199]">
                        <li>• <strong className="text-white">Chemical Coil Washing:</strong> Deep condenser & evaporator descaling</li>
                        <li>• <strong className="text-white">Refrigerant Top-up:</strong> R410A / R22 / R32 gas calibration</li>
                        <li>• <strong className="text-white">Motor Diagnostics:</strong> Amperage, capacitors & contactor inspections</li>
                        <li>• <strong className="text-white">Drain Purging:</strong> Anti-algae chemical drain line clearing</li>
                      </ul>
                    </div>

                    <div className="space-y-2 border border-[#2a2c31] p-4 bg-[#141518]">
                      <div className="font-bold uppercase tracking-wider text-[#c2593f] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Emergency 24/7 Response</span>
                      </div>
                      <p className="text-xs text-[#a3a199] leading-relaxed">
                        Rapid technical dispatch across Muscat (Ghobra, Seeb, Bausher, Ruwi, Mawaleh) for immediate compressor triage and emergency cooling recovery.
                      </p>
                      <div className="pt-2">
                        <button
                          onClick={(e) => handleRequestQuote(hvacService.title, e)}
                          className="w-full py-2 bg-[#c2593f] hover:bg-[#a8472f] text-white font-bold uppercase tracking-wider text-[11px] transition"
                        >
                          Request Quote for AC / AMC
                        </button>
                      </div>
                    </div>

                    {/* Integrated BMS Ready Bridge */}
                    <div className="md:col-span-3 p-4 bg-[#141518] border-l-2 border-[#c2593f] border-y border-r border-[#2a2c31] flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] bg-[#c2593f] text-white font-bold px-1.5 py-0.5 uppercase tracking-wider">
                            Central Automation Integration
                          </span>
                          <span className="text-xs font-bold text-white">Full BMS & DDC Interoperability</span>
                        </div>
                        <p className="text-xs text-[#a3a199]">
                          All Split, Package, and Cassette AC units can be directly networked into our Building Management Systems for automated setpoint modulation, chiller staging, night setback, and central fault telemetry.
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleRequestQuote('Building Management Systems (BMS) & Automation', e)}
                        className="px-4 py-2 bg-[#2a2c31] hover:bg-[#c2593f] text-white text-xs font-bold uppercase tracking-wider whitespace-nowrap transition cursor-pointer shrink-0"
                      >
                        Explore BMS Integration
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            MAJOR TECHNICAL DIVISIONS: COLD ROOMS, DUCTING & CLADDING (WITH SMOOTH ACCORDION)
           ========================================================================= */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-2 border-b border-[#dedcd3]">
            <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#141518]">
              Industrial Infrastructure & Automation Divisions
            </h3>
            <span className="text-xs text-[#78766f]">
              4 Core Engineering Divisions (All 5 Primary Services) • Click to Expand Specs Smoothly
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
            {majorTechnicalServices.map((service) => {
              const isExpanded = expandedServiceId === service.id;
              const isBMS = service.id === 'bms-automation';

              return (
                <div
                  key={service.id}
                  onClick={() => toggleExpand(service.id)}
                  className={`border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                    isBMS
                      ? 'bg-[#181a1e] text-[#f7f6f2] border-[#383a40] hover:border-[#c2593f] shadow-xs'
                      : 'bg-white border-[#dedcd3] hover:border-[#141518] hover:shadow-xs text-[#141518]'
                  } ${
                    isExpanded 
                      ? 'ring-2 ring-[#c2593f] border-[#c2593f]' 
                      : ''
                  }`}
                >
                  <div>
                    {/* Visual Card Header with Dedicated Technical Background Photo */}
                    <div className="relative h-44 w-full overflow-hidden bg-[#141518]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover object-center opacity-85 group-hover:scale-105 group-hover:opacity-95 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                      
                      {/* Top Badges */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                        <span className="text-[9px] bg-black/80 backdrop-blur-xs text-white uppercase font-bold px-2 py-0.5 border border-white/20">
                          {service.category}
                        </span>
                        {service.badge && (
                          <span className="text-[9px] bg-[#c2593f] text-white font-bold px-2 py-0.5 uppercase tracking-wide">
                            {service.badge}
                          </span>
                        )}
                      </div>

                      {/* Bottom Title on Image */}
                      <div className="absolute bottom-2.5 left-2.5 right-2.5">
                        <h4 className="font-serif-display text-base sm:text-lg font-bold text-white drop-shadow-xs leading-tight">
                          {service.title}
                        </h4>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 space-y-3.5">
                      
                      {/* Quick Takeaway Banner - Instant Read */}
                      <div className={`p-2.5 border-l-2 border-[#c2593f] text-xs ${
                        isBMS ? 'bg-[#141518]' : 'bg-[#f7f6f2]'
                      }`}>
                        <strong className={`font-bold block ${isBMS ? 'text-white' : 'text-[#141518]'}`}>
                          Key Deliverable:
                        </strong>
                        <span className={`font-medium leading-tight text-[11px] ${
                          isBMS ? 'text-[#ccc9bf]' : 'text-[#57595d]'
                        }`}>
                          {service.keyTakeaway}
                        </span>
                      </div>

                      <p className={`text-xs leading-relaxed ${
                        isBMS ? 'text-[#a3a199]' : 'text-[#4a4d53]'
                      }`}>
                        {service.shortDesc}
                      </p>

                      {/* Scannable Bullets with Bold Lead-Ins */}
                      <div className={`space-y-1.5 pt-2 border-t ${
                        isBMS ? 'border-[#2a2c31]' : 'border-[#f0eee6]'
                      }`}>
                        {service.highlights.slice(0, 3).map((h, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-xs">
                            <span className="text-[#c2593f] font-bold text-xs mt-0.5">•</span>
                            <div className="text-xs leading-snug">
                              {renderLeadText(h, isBMS)}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Direct jump to full BMS Supervisor Workstation if BMS */}
                      {isBMS && (
                        <div className="pt-2">
                          <a
                            href="#bms-automation"
                            onClick={(e) => {
                              e.stopPropagation();
                              document.querySelector('#bms-automation')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full py-2 bg-[#c2593f]/20 hover:bg-[#c2593f] text-white border border-[#c2593f]/50 text-[11px] font-bold uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            <span>Open SCADA Console ↓</span>
                          </a>
                        </div>
                      )}

                      {/* SMOOTH ACCORDION GRID FOR DETAILED SPECS */}
                      <div className={`accordion-grid ${isExpanded ? 'expanded' : ''}`} onClick={(e) => e.stopPropagation()}>
                        <div className="accordion-inner">
                          <div className={`pt-4 mt-4 border-t-2 space-y-4 text-xs ${
                            isBMS ? 'border-[#2a2c31]' : 'border-[#dedcd3]'
                          }`}>
                            <div className="space-y-2">
                              <div className="font-bold uppercase tracking-wider text-[#c2593f]">
                                Detailed Scope & Standards:
                              </div>
                              <p className={`leading-relaxed ${isBMS ? 'text-[#ccc9bf]' : 'text-[#3d4046]'}`}>
                                {service.fullDesc}
                              </p>
                            </div>

                            <div className={`space-y-1.5 p-3 border ${
                              isBMS ? 'bg-[#141518] border-[#2a2c31]' : 'bg-[#f7f6f2] border-[#dedcd3]'
                            }`}>
                              <div className="font-bold uppercase text-[10px] text-[#78766f]">
                                Engineering Specifications:
                              </div>
                              {service.specifications.map((spec, idx) => (
                                <div key={idx} className="text-[11px] leading-snug">
                                  {renderLeadText(spec, isBMS)}
                                </div>
                              ))}
                            </div>

                            <button
                              onClick={(e) => handleRequestQuote(service.title, e)}
                              className="w-full py-2.5 bg-[#c2593f] hover:bg-[#a8472f] text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <span>Inquire for {service.title}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Card Footer: Expand Toggle + Quick Inquire */}
                  <div className={`px-5 py-3 border-t flex items-center justify-between text-xs ${
                    isBMS ? 'bg-[#141518] border-[#2a2c31]' : 'bg-[#faf9f6] border-[#dedcd3]'
                  }`}>
                    <span className={`font-bold transition flex items-center gap-1 ${
                      isBMS ? 'text-[#ccc9bf] group-hover:text-white' : 'text-[#141518] group-hover:text-[#c2593f]'
                    }`}>
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5 text-[#c2593f]" />
                          <span>Hide Details</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5 text-[#c2593f]" />
                          <span>Expand Details</span>
                        </>
                      )}
                    </span>

                    <button
                      onClick={(e) => handleRequestQuote(service.title, e)}
                      className="font-bold text-[#c2593f] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Dedicated BMS Automation Division Banner Bridging to Full BMS Section */}
          <div className="mt-8 bg-[#141518] border-2 border-[#2a2c31] hover:border-[#c2593f] p-6 sm:p-8 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#c2593f] shrink-0"></span>
                <span className="text-xs uppercase tracking-widest text-[#c2593f] font-bold">
                  Standout Feature Division
                </span>
                <span className="text-[#a3a199] text-xs font-mono">• BACnet / Modbus RTU & IP</span>
              </div>
              <h4 className="font-serif-display text-xl sm:text-2xl font-bold text-white">
                Building Management Systems (BMS) & Automation
              </h4>
              <p className="text-xs sm:text-sm text-[#ccc9bf] leading-relaxed">
                Direct Digital Control (DDC) panels and continuous telemetry interconnecting chillers, AHUs, ventilation networks, and energy distribution. Explore the dedicated interactive BMS Supervisor workstation below.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href="#bms-automation"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#bms-automation')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Open BMS Feature Section</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={(e) => handleRequestQuote('Building Management Systems (BMS) & Automation', e)}
                className="px-4 py-3 border border-[#40434b] hover:border-white text-[#ccc9bf] hover:text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Request BMS Quote</span>
              </button>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SPECIALIZED & SMALLER SERVICES GRID (COMPACT CARDS, SMALL DESCRIPTIONS, SMOOTH EXPAND)
           ========================================================================= */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-2 border-b border-[#dedcd3]">
            <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#141518]">
              Specialized MEP & Appliance Support Services
            </h3>
            <span className="text-xs text-[#78766f]">
              Compact Scopes • Rapid On-Site Dispatch Across Muscat
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {smallerServices.map((service) => {
              const isExpanded = expandedServiceId === service.id;

              return (
                <div
                  key={service.id}
                  onClick={() => toggleExpand(service.id)}
                  className={`bg-white border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                    isExpanded
                      ? 'border-[#141518] shadow-md ring-1 ring-[#141518]'
                      : 'border-[#dedcd3] hover:border-[#141518]'
                  }`}
                >
                  <div className="p-5 space-y-3">
                    
                    {/* Header line: Title & Badge */}
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif-display text-base font-bold text-[#141518] group-hover:text-[#c2593f] transition">
                        {service.title}
                      </h4>
                      {service.badge && (
                        <span className="text-[10px] bg-[#f7f6f2] border border-[#dedcd3] text-[#c2593f] font-bold px-2 py-0.5 shrink-0 uppercase tracking-wide">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    {/* Instant Read Takeaway */}
                    <div className="text-[11px] font-bold text-[#141518] bg-[#f7f6f2] px-2.5 py-1 border-l-2 border-[#141518]">
                      {service.keyTakeaway}
                    </div>

                    {/* Small Concise Description (as requested) */}
                    <p className="text-xs text-[#57595d] leading-relaxed">
                      {service.shortDesc}
                    </p>

                    {/* Scannable Bullet Highlights */}
                    <div className="space-y-1 pt-2 border-t border-[#f0eee6]">
                      {service.highlights.slice(0, 2).map((h, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-xs text-[#3d4046]">
                          <span className="text-[#c2593f] font-bold text-xs">•</span>
                          <span className="line-clamp-1">{renderLeadText(h)}</span>
                        </div>
                      ))}
                    </div>

                    {/* SMOOTH ACCORDION GRID FOR SMALL SERVICES */}
                    <div className={`accordion-grid ${isExpanded ? 'expanded' : ''}`} onClick={(e) => e.stopPropagation()}>
                      <div className="accordion-inner">
                        <div className="pt-3 mt-3 border-t border-[#dedcd3] space-y-3 text-xs">
                          <p className="text-[#3d4046] leading-relaxed">
                            {service.fullDesc}
                          </p>

                          <div className="space-y-1 bg-[#f7f6f2] p-2.5 border border-[#dedcd3] text-[11px]">
                            <strong className="block text-[#141518] uppercase text-[10px]">Specifications:</strong>
                            {service.specifications.map((spec, idx) => (
                              <div key={idx} className="leading-snug">
                                {renderLeadText(spec)}
                              </div>
                            ))}
                          </div>

                          <button
                            onClick={(e) => handleRequestQuote(service.title, e)}
                            className="w-full py-2 bg-[#141518] hover:bg-[#c2593f] text-white text-[11px] font-bold uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <span>Inquire / Request Service</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Footer toggle button */}
                  <div className="px-5 py-2.5 border-t border-[#dedcd3] bg-[#faf9f6] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#57595d] group-hover:text-[#141518] flex items-center gap-1 text-[11px]">
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-3 h-3 text-[#c2593f]" />
                          <span>Close</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3 h-3 text-[#c2593f]" />
                          <span>View Details</span>
                        </>
                      )}
                    </span>

                    <button
                      onClick={(e) => handleRequestQuote(service.title, e)}
                      className="font-bold text-[#141518] hover:text-[#c2593f] inline-flex items-center gap-1 text-[11px] cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
