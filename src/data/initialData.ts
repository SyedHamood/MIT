import { User, Enquiry, ServiceItem, CaseStudyItem, WhyChooseUsPoint } from '../types';

export const COMPANY_CONTACT = {
  name: 'Modern Integrated Trading L.L.C.',
  legalForm: 'Technical Services Provider',
  country: 'Sultanate of Oman',
  city: 'Muscat',
  address: 'Ghobra, Near Makkah Hypermarket, Muscat, Sultanate of Oman',
  leader: 'Mohammed Ashraf',
  seniorTechnician: 'Muhammed Azhar',
  phone: '+968 969-303-52',
  email: 'info@mi-trading-llc.com',
  ashrafEmail: 'ashraf@mi-trading-llc.com',
  azharPhone: '+968 94783440',
  azharEmail: 'azhar@mi-trading-llc.com',
  workingHours: 'Saturday to Thursday: 8:00 AM – 7:00 PM',
  emergencySupport: '24/7 Technical Dispatch Across Muscat & Surrounding Regions',
  crNumber: '1356268',
  chamberOfCommerce: 'Oman Chamber of Commerce & Industry (OCCI) - CR 1356268',
};

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-admin-1',
    name: 'Mohammed Ashraf',
    email: 'ashraf@mi-trading-llc.com',
    password: 'Admin@2026',
    role: 'admin',
    organization: 'Modern Integrated Trading L.L.C.',
    phone: '+968 969-303-52',
    createdAt: '2026-01-10T08:00:00Z',
  },
  {
    id: 'usr-tech-2',
    name: 'Muhammed Azhar',
    email: 'azhar@mi-trading-llc.com',
    password: 'Tech@2026',
    role: 'user',
    organization: 'Technical Operations',
    phone: '+968 94783440',
    createdAt: '2026-02-01T09:30:00Z',
  },
];

export const INITIAL_ENQUIRIES: Enquiry[] = [];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'hvac-air-conditioning',
    title: 'HVAC & Air Conditioning Solutions',
    shortDesc: 'Turnkey installation, routine servicing, and preventative maintenance for Split AC, Package AC, and Cassette AC units, backed by structured Annual Maintenance Contracts (AMC).',
    fullDesc: 'We deliver comprehensive climate control and cooling engineering for residential villas, commercial towers, and institutional facilities. Our services encompass Split AC systems, heavy-duty Package AC chillers, and ceiling Cassette units, backed by structured Annual Maintenance Contracts (AMC) and rapid on-demand emergency dispatch across Muscat.',
    category: 'Cooling Systems',
    keyTakeaway: 'Split, Package & Cassette AC • Chiller Servicing • AMC Contracts',
    highlights: [
      'Split, Package & Cassette AC: Sizing, installation, duct connection & commissioning',
      'Annual Maintenance Contracts (AMC): Scheduled quarterly preventative audits & cleaning',
      'Coil & Compressor Care: Chemical coil deep wash, leak testing & certified gas recharge',
      'Extreme Heat Calibration: Heavy-duty compressors rated for Oman’s 50°C+ summer peaks'
    ],
    specifications: [
      'Equipment Supported: Split ACs (1.5–3.0 Ton), Rooftop Package Units, Cassette ACs, Ducted Splits',
      'Service Modes: Comprehensive Annual Maintenance Contracts (AMC) & 24/7 on-demand breakdown dispatch',
      'Coverage Sectors: Residential villas, commercial headquarters, healthcare clinics, retail plazas'
    ],
    image: '/assets/images/service_hvac_ac_vent_1794226258280.jpg',
    badge: 'Core High Demand • Priority #1'
  },
  {
    id: 'cold-room-solutions',
    title: 'Cold Room Solutions & Construction',
    shortDesc: 'Design, panel erection, and technical maintenance of industrial cold storage facilities engineered for strict temperature preservation (-40°C to +15°C).',
    fullDesc: 'Comprehensive solutions for turnkey cold room construction, insulation panel assembly, and thermal plant servicing. Custom-engineered for government defense facilities, pharmaceutical logistics, and commercial food distribution centers with automated real-time telemetry.',
    category: 'Cold Storage',
    keyTakeaway: 'Modular PIR/PUR Panels • Blast Freezers • -40°C to +15°C Storage',
    highlights: [
      'Modular Panel Construction: High-density PIR/PUR panels with hygienic floor coving',
      'Precision Thermal Control: Blast freezing (-40°C) to chilled holding (+15°C)',
      'Government Credentials: Built to Royal Oman Police and military health specifications',
      'Preventative Safeguards: Automated climate controllers, backup compressors & audible alarms'
    ],
    specifications: [
      'Applications: Food logistics depots, pharmaceutical storage, defense cold storage, institutional catering',
      'Insulation Specs: 100mm–150mm rigid Polyurethane (PUR/PIR) with high-density cam-locks',
      'Maintenance: Scheduled quarterly preventive contracts & rapid-response refrigerant repair'
    ],
    image: '/assets/images/service_cold_room_1794226258773.jpg',
    badge: 'Industrial Flagship'
  },
  {
    id: 'ducting-partition',
    title: 'GI & PI Ducting & Partition Works',
    shortDesc: 'Custom fabrication, sizing, and erection of Galvanized Iron (GI) ducting, lightweight Pre-Insulated (PI) ducting, and commercial drywall spatial partitions.',
    fullDesc: 'Precision airflow distribution networks engineered for aerodynamic efficiency, noise reduction, and thermal balance. We fabricate and install heavy-duty GI ducting, high-performance lightweight PI phenolic ducting, fire dampers, and commercial spatial partition walls.',
    category: 'Ventilation & Fabrication',
    keyTakeaway: 'Galvanized Iron (GI) & Pre-Insulated (PI) Ducting • Acoustic Partitions',
    highlights: [
      'GI Ducting Fabrication: Precision sheet metal cutting, seam locking & SMACNA compliance',
      'PI Phenolic Ducting: Lightweight, high-thermal-efficiency pre-insulated duct networks',
      'Air Balancing Hardware: Motorized volume control dampers, fire dampers & linear slot diffusers',
      'Architectural Partitions: Insulated commercial drywall, acoustic barriers & spatial dividing'
    ],
    specifications: [
      'Sheet Specifications: Galvanized Iron (GI 0.6mm–1.2mm), Pre-Insulated (PI) Phenolic Panels',
      'Standards Compliance: SMACNA airflow dynamics, DW144 ventilation & civil defense fire standards',
      'Facility Types: Commercial office towers, shopping malls, institutional kitchens, logistics hubs'
    ],
    image: '/assets/images/service_gi_pi_ducting_1794226260039.jpg',
    badge: 'GI & PI Certified'
  },
  {
    id: 'cladding-insulation',
    title: 'Cladding & Thermal Insulation',
    shortDesc: 'Protective metal cladding, PUR/PIR thermal insulation, and acoustic barriers safeguarding high-capacity HVAC ductwork and chilled fluid lines.',
    fullDesc: 'Specialized thermal insulation and protective cladding engineered to withstand Oman’s extreme ambient heat, UV radiation, and coastal humidity. We install aluminum and stainless steel sheet cladding, closed-cell elastomeric rubber, and rigid polyurethane pipe jacketing.',
    category: 'Thermal Protection',
    keyTakeaway: 'Aluminum Jacketing • Vapor-Proof Insulation • Pipe Condensation Control',
    highlights: [
      'Protective Metal Cladding: Embossed aluminum (0.5mm–1.2mm) & marine-grade stainless steel',
      'PIR & Elastomeric Jacketing: High-density pipe insulation eliminating line sweating',
      'UV & Weather Protection: Exterior roof run jacketing engineered against severe sun degradation',
      'Chilled Water Condensation Control: Hermetic vapor sealing preventing corrosion under insulation (CUI)'
    ],
    specifications: [
      'Cladding Materials: Aluminum sheet (stucco embossed or mill finish), Stainless Steel 304/316',
      'Insulation Media: Nitrile rubber, Rockwool, Glass wool, Rigid Polyurethane (PUR/PIR)',
      'Thermal Operating Range: -50°C chilled refrigerant loops up to +140°C steam/hot lines'
    ],
    image: '/assets/images/service_cladding_insulation_1794226259611.jpg',
    badge: 'Thermal Defense'
  },
  {
    id: 'bms-automation',
    title: 'Building Management Systems (BMS) & Automation',
    shortDesc: 'Turnkey installation and central telemetry integration connecting HVAC, chillers, ventilation, and power monitoring under a unified automated building control system.',
    fullDesc: 'We engineer and install advanced Building Management Systems (BMS) for commercial towers, ministry headquarters, and corporate facilities across Oman. Our systems integrate chillers, air handling units (AHUs), variable refrigerant flow (VRF), exhaust fans, and electrical telemetry into a single intelligent platform for automated setpoint control, energy conservation, and immediate fault diagnostics.',
    category: 'Automation & Controls',
    keyTakeaway: 'Centralized Facility Oversight • Automated Energy Efficiency • Smart Telemetry Alarms',
    highlights: [
      'Centralized Building Integration: Interconnects HVAC, chilled water loops, lighting, and backup generators',
      'Energy Conservation Optimization: Automated setpoint scheduling and variable speed modulation cutting power draw',
      '24/7 Digital Fault Telemetry: Real-time sensor monitoring with automated instant SMS/email alarm dispatch',
      'DDC Controller Installation: Direct Digital Control (DDC) panels, field sensor wiring, and calibration'
    ],
    specifications: [
      'Supported Protocols: BACnet, Modbus, LonWorks, and IP-based automated building controllers',
      'Target Facilities: Commercial office towers, government ministry complexes, shopping malls, healthcare hubs',
      'Service Scope: Turnkey greenfield BMS deployment, legacy system retrofits, and preventative AMC contracts'
    ],
    image: '/assets/images/service_bms_automation_1794226260710.jpg',
    badge: 'Smart Technology'
  },
  {
    id: 'home-appliances',
    title: 'Household & Commercial Appliances',
    shortDesc: 'Rapid on-site troubleshooting, diagnostic repair, and component servicing for domestic and commercial refrigerators, washing machines, and microwave ovens.',
    fullDesc: 'Reliable on-site diagnostic and repair services for everyday homeowners, residential complex caretakers, and hospitality operators. Certified technicians rapidly resolve electrical, cooling, and mechanical faults using genuine verified parts.',
    category: 'Appliance Servicing',
    isSmallerService: true,
    keyTakeaway: 'Refrigerators • Washing Machines • Microwave Ovens',
    highlights: [
      'Refrigerators & Freezers: Compressor replacement, thermostat calibration & gas recharge',
      'Washing Machines: Motor, water pump, spin mechanism & electronic board diagnostics',
      'Microwave Ovens: Magnetron, high-voltage diode, door interlocks & turntable repairs',
      'Rapid Turnaround: Same-day residential inspection & verified electrical safety checks'
    ],
    specifications: [
      'Supported Units: Single/double-door refrigerators, deep chest freezers, front/top load washers, microwave ovens',
      'Service Scope: On-site residential technician visits and specialized workshop repair',
      'Spare Parts: Factory-grade replacement parts backed by operational functionality warranties'
    ],
    image: '/assets/images/service_appliances_1794226263321.jpg',
    badge: 'Same-Day Dispatch'
  },
  {
    id: 'electrical-maintenance',
    title: 'Electrical Maintenance & Diagnostics',
    shortDesc: 'Comprehensive electrical diagnostics, switchboard servicing, power factor correction, and energy efficiency optimization across commercial systems.',
    fullDesc: 'Comprehensive electrical maintenance services including switchboard servicing, power factor correction, and appliance repair. (15% improved energy efficiency achieved for Zawawi Group).',
    category: 'Electrical Systems',
    isSmallerService: true,
    keyTakeaway: '15% Documented Power Savings • Distribution Boards • Safety Audits',
    highlights: [
      '15% Efficiency Impact: Proven power factor optimization recorded for Zawawi Group',
      'Distribution Boards: Circuit breaker replacement, thermal scanning & busbar balancing',
      'Preventative Safety Audits: Comprehensive grounding, earth leakage & overload protection',
      'Commercial Diagnostics: Rapid fault isolation for uninterrupted operational runtime'
    ],
    specifications: [
      'Documented Benchmark: 15% improvement in facility energy efficiency for Zawawi Group',
      'Standards: National electrical codes and strict Omani safety compliance',
      'Scope: Commercial distribution boards, industrial machinery wiring, surge protection'
    ],
    image: '/assets/images/service_electrical_1794226265017.jpg',
    badge: '15% Efficiency Gain'
  },
  {
    id: 'plumbing-services',
    title: 'Commercial Plumbing & Fluid Lines',
    shortDesc: 'Commercial and institutional plumbing solutions, from high-pressure booster pump maintenance to 24/7 emergency leak containment.',
    fullDesc: 'Comprehensive plumbing solutions addressing everything from scheduled preventive maintenance to emergency leak repairs, ensuring continuous fluid supply and wastewater drainage.',
    category: 'Plumbing & Mechanical',
    isSmallerService: true,
    keyTakeaway: 'Booster Pumps • Drainage Networks • 24/7 Leak Containment',
    highlights: [
      'Pressure Booster Pumps: Multi-stage pump overhauls, pressure switches & tank bladder maintenance',
      'Sanitary & Drainage Networks: Commercial waste line declogging & grease trap maintenance',
      'Emergency Leak Triage: 24/7 rapid containment of burst pipes and valve failures',
      'Water Treatment: Storage tank chemical sanitization and filtration cartridge servicing'
    ],
    specifications: [
      'Facilities: Commercial towers, logistics depots, healthcare facilities, and government complexes',
      'Materials: PPR, UPVC, CPVC, copper lines, and ductile iron water mains',
      'Support: Preventative annual contracts and immediate 24/7 emergency dispatch'
    ],
    image: '/assets/images/service_plumbing_1794226265320.jpg',
    badge: '24/7 Emergency Triage'
  },
  {
    id: 'kitchen-equipment',
    title: 'Kitchen Equipments & Culinary Cold',
    shortDesc: 'Installation, emergency servicing, and preventative upkeep for institutional culinary refrigeration, deep freezers, and prep appliances.',
    fullDesc: 'High-quality, reliable commercial kitchen equipment maintenance tailored to hospitality and institutional food operations, ensuring zero spoilage and strict health inspection compliance.',
    category: 'Kitchen & Appliances',
    isSmallerService: true,
    keyTakeaway: 'Commercial Freezers • Prep Chillers • Cooking Appliances',
    highlights: [
      'Culinary Refrigeration: Undercounter chillers, prep tables, display chillers & deep freezers',
      'Kitchen Cooking Units: Commercial gas/electric ovens, fryers, steam kettles & griddles',
      'Exhaust & Ventilation: Commercial kitchen canopy hood maintenance and fan servicing',
      'Preventative AMC: Scheduled temperature logging and sanitary seal inspections'
    ],
    specifications: [
      'Target Clients: Hotels, hospital catering, institutional cafeterias, commercial restaurants',
      'Hardware: Heavy-duty stainless steel refrigeration and culinary prep machinery',
      'Turnaround: Priority emergency dispatch for temperature-critical food holding lines'
    ],
    image: '/assets/images/case_laduree_cold_storage_1794226263646.jpg',
    badge: 'Hospitality Grade'
  },
  {
    id: 'sustainable-solutions',
    title: 'Sustainable Solutions & Telemetry',
    shortDesc: 'Energy-efficient cooling retrofits, eco-friendly low-GWP refrigerants, and automated climate telemetry cutting operational utility costs.',
    fullDesc: 'Innovative cold room and HVAC designs utilizing advanced thermal insulation, eco-friendly refrigerants, and investments in automated climate controllers with real-time telemetry.',
    category: 'Sustainability',
    isSmallerService: true,
    keyTakeaway: 'Eco-Friendly Low-GWP Refrigerants • Automated Cloud Telemetry',
    highlights: [
      'Eco-Friendly Low-GWP Refrigerants: Modern non-ozone depleting refrigerants with low carbon footprint',
      'Automated Climate Telemetry: Continuous digital temperature logging & automated alarm thresholds',
      'Thermal Boundary Upgrades: High-R-value envelope retrofits reducing compressor runtime',
      'Operational Cost Reductions: Documented energy reductions aligning with national green initiatives'
    ],
    specifications: [
      'Target Objective: Minimize facility carbon footprint while reducing peak electrical kilowatt draw',
      'Instrumentation: Automated IoT temperature probes, cloud telemetry loggers, energy meters',
      'Compatibility: Retrofittable to existing commercial cold rooms and chiller networks'
    ],
    image: '/assets/images/service_sustainable_1794226265163.jpg',
    badge: 'Eco-Efficiency'
  }
];

// Strictly from proposal Slide 13 (authentic documented projects only, no filler placeholders)
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-bishara-amc',
    title: 'Multi-Site Commercial Facilities AMC for Bishara Establishment LLC',
    client: 'Bishara Establishment LLC',
    sector: 'Corporate Enterprise',
    highlightMetric: 'Active Annual AMC',
    metricDescription: 'Comprehensive scheduled preventative maintenance across corporate facilities.',
    overview: 'Multi-year structured Annual Maintenance Contract (AMC) delivering quarterly mechanical preventative servicing, cooling plant audits, and priority emergency dispatch across Bishara commercial offices.',
    keyAchievements: [
      'Scheduled Preventative Audits: Quarterly comprehensive mechanical, electrical & chiller inspections',
      'Zero Unplanned Downtime: Preventative filter swaps and chemical coil deep cleans preserving equipment lifespan',
      'Priority Emergency Dispatch: 24/7 dedicated rapid on-site technician response across Muscat',
      'Detailed Service Telemetry: Transparent maintenance logs and predictive component wear assessments'
    ],
    image: '/assets/images/case_bishara_commercial_amc_1794226263843.jpg'
  },
  {
    id: 'cs-whsmith-amc',
    title: 'Commercial HVAC & Airflow AMC for WHSmith (Muscat Airport)',
    client: 'WHSmith',
    sector: 'Aviation Retail & Hospitality',
    highlightMetric: '24/7 Airport Support',
    metricDescription: 'Continuous climate control and cooling maintenance inside Muscat International Airport.',
    overview: 'Dedicated commercial Annual Maintenance Contract (AMC) managing climate control, air balancing, and rapid emergency support for WHSmith retail facilities located inside Muscat International Airport.',
    keyAchievements: [
      'Airport Security Clearance: Certified technician clearance for airside and passenger terminal operations',
      '24/7 Rapid Emergency Response: Zero-delay containment of cooling or airflow disruptions in high-traffic retail',
      'Preventative Climate Maintenance: Scheduled cassette and ducted AC servicing maintaining ambient comfort for passengers',
      'Stringent Aviation Compliance: Strict adherence to Muscat International Airport safety and facility regulations'
    ],
    image: '/assets/images/case_whsmith_airport_amc_1794226263018.jpg'
  },
  {
    id: 'cs-laduree-amc',
    title: 'Turnkey HVAC & Culinary Cold AMC for Ladurée (France)',
    client: 'Ladurée (France)',
    sector: 'Luxury Hospitality & Culinary Cold',
    highlightMetric: 'Dual Prime Locations',
    metricDescription: 'Serving prestigious outlets at Muscat International Airport & Mall of Oman.',
    overview: 'Specialized Annual Maintenance Contract (AMC) delivering precision climate control and culinary cold storage preservation for international French luxury patisserie Ladurée across both Muscat International Airport and Mall of Oman.',
    keyAchievements: [
      'Dual Facility Coverage: Active preventative maintenance at Muscat International Airport and Mall of Oman',
      'Precision Temperature Regulation: Maintaining strict temperature tolerances for delicate patisserie refrigeration',
      'Emergency Cold Chain Triage: Rapid 24/7 dispatch safeguarding luxury culinary goods from heat exposure',
      'Hygiene & Municipality Compliance: Strict adherence to Omani food safety and sanitary health standards'
    ],
    image: '/assets/images/case_laduree_cold_storage_1794226263646.jpg'
  },
  {
    id: 'cs-1',
    title: 'Cold Room for Royal Oman Police',
    client: 'Royal Oman Police',
    sector: 'Government Agency',
    highlightMetric: 'Delivered On Time',
    metricDescription: 'Met highest standards of quality and enhanced operational efficiency.',
    overview: 'This project was delivered on time and met the highest standards of quality. The cold room installation not only adhered to stringent specifications but also enhanced the operational efficiency of the Royal Oman Police.',
    keyAchievements: [
      'Zero Downtime Delivery: Executed strictly on schedule without disrupting active police logistics',
      'Rigorous Defense Standards: Adhered to stringent technical specifications and sanitary criteria',
      'Operational Efficiency: Enhanced cold chain storage capacity for police institutional supply',
      'Ongoing Support: Long-term preventative maintenance and 24/7 technical on-call assistance'
    ],
    image: '/assets/images/service_cold_room_1794226258773.jpg'
  },
  {
    id: 'cs-2',
    title: 'Electrical Maintenance for Zawawi Group',
    client: 'Zawawi Group',
    sector: 'Corporate Group',
    highlightMetric: '15% Efficiency Gain',
    metricDescription: 'Successfully improved energy efficiency by 15% through electrical maintenance.',
    overview: 'We successfully improved energy efficiency by 15% through our electrical maintenance services. This not only reduced operational costs for Zawawi Group but also contributed to their sustainability goals.',
    keyAchievements: [
      '15% Documented Power Savings: Measurable reduction in facility electrical kilowatt draw',
      'Operating Cost Reduction: Direct recurring utility savings for Zawawi commercial complex',
      'Corporate Sustainability Goals: Aligned facility systems with national eco-efficiency benchmarks',
      'Comprehensive Servicing: Switchboard overhaul, appliance diagnostics, and power factor tuning'
    ],
    image: '/assets/images/service_electrical_1794226265017.jpg'
  }
];

export const CLIENT_LOGOS = [
  { name: 'Ministry of Health (MOH)', badge: 'Government', sector: 'Public Healthcare' },
  { name: 'Royal Court Affairs (RCA)', badge: 'Government', sector: 'Royal Entity' },
  { name: 'Royal Oman Police (ROP)', badge: 'Government', sector: 'Public Defense' },
  { name: 'Oman Royal Air Force (RAFO)', badge: 'Defense', sector: 'Military Aviation' },
  { name: 'Army Units Across Oman', badge: 'Defense', sector: 'Armed Forces' },
  { name: 'Bishara Establishment LLC', badge: 'Corporate', sector: 'Commercial Enterprise' },
  { name: 'WHSmith (Muscat Airport)', badge: 'Commercial', sector: 'Aviation Retail & Hospitality' },
  { name: 'Ladurée (France)', badge: 'Hospitality', sector: 'Muscat Airport & Mall of Oman' },
  { name: 'Zawawi Group', badge: 'Corporate', sector: 'Corporate Group' },
  { name: 'Mohsin Haider Darwish (MHD)', badge: 'Corporate', sector: 'Conglomerate' },
  { name: 'Shah Nagardas', badge: 'Corporate', sector: 'Commercial Trading' },
];

export const WHY_CHOOSE_US_POINTS: WhyChooseUsPoint[] = [
  {
    title: 'Industry Expertise',
    takeaway: '20+ Years Field Experience',
    desc: 'Led by founder Mohammed Ashraf, our team brings decades of combined hands-on mastery in HVAC and cold storage tailored specifically to Oman’s extreme climate.',
    badge: 'Leadership'
  },
  {
    title: 'Comprehensive MEP Scope',
    takeaway: 'Single-Source Accountability',
    desc: 'From central AC and modular cold rooms to GI/PI ducting, cladding, and Building Management Systems (BMS) automation—eliminating the headache of multiple sub-contractors.',
    badge: 'Turnkey Scope'
  },
  {
    title: 'Government & Royal Proven',
    takeaway: 'Ministry-Grade Standards',
    desc: 'Trusted by Ministry of Health (MOH), Royal Court Affairs (RCA), Royal Oman Police (ROP), and RAFO with verified on-time project execution.',
    badge: 'Proven Record'
  },
  {
    title: 'Competitive Tendering',
    takeaway: 'Cost-Effective High ROI',
    desc: 'Transparent pricing with engineering value that maximizes equipment lifespan and delivers tangible recurring reductions in energy and repair bills.',
    badge: 'Fair Value'
  },
  {
    title: 'Customer Satisfaction',
    takeaway: '98% Documented Approval',
    desc: 'A verified 98% positive client satisfaction rate earned through rapid 24/7 on-site emergency dispatch and uncompromising technical diligence.',
    badge: '98% Rating'
  },
  {
    title: 'Sustainable Engineering',
    takeaway: '15% Efficiency Benchmark',
    desc: 'Documented 15% energy reductions achieved for corporate partners through smart BMS automation, low-GWP refrigerants, power factor optimization, and real-time telemetry.',
    badge: 'Eco-Efficiency'
  }
];
