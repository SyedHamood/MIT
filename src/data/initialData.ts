import { User, Enquiry, ServiceItem, CaseStudyItem } from '../types';

export const COMPANY_CONTACT = {
  name: 'Modern Integrated Trading',
  legalForm: 'Technical Services Provider',
  country: 'Sultanate of Oman',
  city: 'Muscat',
  address: 'Ghobra, Near Makkah Hypermarket, Muscat, Sultanate of Oman',
  leader: 'Mohammed Ashraf',
  seniorTechnician: 'Muhammed Azhar',
  phone: '+968 969-303-52',
  email: 'asf74@gmail.com',
  workingHours: 'Saturday to Thursday: 8:00 AM – 7:00 PM',
  emergencySupport: '24/7 Technical Dispatch Across Muscat & Surrounding Regions',
  crNumber: 'CR: Pending Final Clearance',
  taxRegistrationNumber: 'VAT ID: Pending Official Certificate',
  chamberOfCommerce: 'Oman Chamber of Commerce & Industry (OCCI)',
};

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-admin-1',
    name: 'Mohammed Ashraf',
    email: 'admin@modernintegrated.om',
    password: 'Admin@2026',
    role: 'admin',
    organization: 'Modern Integrated Trading',
    phone: '+968 969-303-52',
    createdAt: '2026-01-10T08:00:00Z',
  },
  {
    id: 'usr-tech-2',
    name: 'Muhammed Azhar',
    email: 'technician@modernintegrated.om',
    password: 'Tech@2026',
    role: 'user',
    organization: 'Technical Operations',
    phone: '+968 969-303-52',
    createdAt: '2026-02-01T09:30:00Z',
  },
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
  {
    id: 'ENQ-101',
    clientName: 'Procurement Division',
    company: 'Royal Oman Police',
    email: 'logistics@rop.gov.om',
    phone: '+968 2456-0000',
    serviceType: 'Cold Room Solutions',
    projectScope: 'Temperature-controlled storage facility inspection',
    priority: 'emergency',
    message: 'Cold room installation and temperature calibration required for logistics depot.',
    status: 'new',
    notes: ['Initial request logged from proposal portfolio.'],
    createdAt: '2026-10-30T09:15:00Z',
  },
  {
    id: 'ENQ-102',
    clientName: 'Facilities Department',
    company: 'Zawawi Group',
    email: 'facilities@zawawi.om',
    phone: '+968 2460-0000',
    serviceType: 'Electrical Maintenance',
    projectScope: 'Energy efficiency audit & electrical maintenance',
    priority: 'priority',
    message: 'Requesting electrical maintenance to review and optimize facility power efficiency.',
    status: 'new',
    notes: ['Follow-up scheduled regarding 15% efficiency initiative.'],
    createdAt: '2026-10-29T14:40:00Z',
  },
  {
    id: 'ENQ-103',
    clientName: 'Operations Team',
    company: 'Mohsin Haider Darwish (MHD)',
    email: 'service@mhd.om',
    phone: '+968 2470-0000',
    serviceType: 'Kitchen Equipment & Appliances',
    projectScope: 'Commercial kitchen appliance servicing',
    priority: 'standard',
    message: 'Routine maintenance and inspection for commercial kitchen cooling and food prep units.',
    status: 'resolved',
    notes: ['Service completed and verified.'],
    createdAt: '2026-10-27T11:00:00Z',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'cold-room-solutions',
    title: 'Cold Room Solutions',
    shortDesc: 'Specialized construction, repair, and maintenance of cold room facilities tailored for storage of temperature-sensitive goods, ensuring optimal conditions.',
    fullDesc: 'We offer comprehensive solutions for cold room construction, repair, and maintenance, ensuring optimal temperature control and energy efficiency for your storage needs.',
    category: 'Cold Storage',
    highlights: [
      'Cold room construction & insulation',
      'Optimal temperature control & calibration',
      'Ongoing repair & preventative maintenance',
      'Optimal conditions for temperature-sensitive goods'
    ],
    specifications: [
      'Application: Food preservation, medical, defense, and commercial logistics',
      'Controls: Automated climate control & temperature monitoring',
      'Maintenance: Scheduled maintenance contracts & emergency repair'
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    badge: 'Core Focus'
  },
  {
    id: 'electrical-maintenance',
    title: 'Electrical Maintenance',
    shortDesc: 'Comprehensive electrical maintenance services, including appliance repair and servicing to ensure safety and efficiency in your electrical systems.',
    fullDesc: 'Our team offers comprehensive electrical maintenance services, including appliance repair and servicing to ensure safety and efficiency in your electrical systems. (15% improved energy efficiency achieved for Zawawi Group).',
    category: 'Electrical Systems',
    highlights: [
      'Appliance repair and servicing',
      'Safety inspections & system diagnostics',
      'Energy efficiency optimization',
      'Commercial & industrial electrical support'
    ],
    specifications: [
      'Efficiency Impact: Successfully improved energy efficiency by 15% for Zawawi Group',
      'Safety: Comprehensive safety compliance and regular testing',
      'Service Scope: Commercial appliances, switchboards, and distribution'
    ],
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
    badge: '15% Efficiency Record'
  },
  {
    id: 'plumbing-services',
    title: 'Plumbing Services',
    shortDesc: 'Comprehensive plumbing solutions, addressing everything from routine maintenance to emergency repairs, ensuring functionality and reliability.',
    fullDesc: 'We provide comprehensive plumbing solutions, addressing everything from routine maintenance to emergency repairs, ensuring functionality and reliability across commercial and institutional properties.',
    category: 'Plumbing & Mechanical',
    highlights: [
      'Routine plumbing maintenance',
      'Emergency leak & pipe repairs',
      'Commercial water systems servicing',
      'Reliability & functional testing'
    ],
    specifications: [
      'Coverage: Commercial buildings, warehouses, and government facilities',
      'Service: Preventative care, line diagnostics, and emergency repair'
    ],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'kitchen-equipment',
    title: 'Kitchen Equipments',
    shortDesc: 'High-quality, reliable kitchen equipment tailored to meet the unique needs of our clients, from installations to emergency repairs.',
    fullDesc: 'We provide high-quality, reliable kitchen equipment tailored to meet the unique needs of our clients, from installations to emergency repairs.',
    category: 'Kitchen & Appliances',
    highlights: [
      'Commercial kitchen equipment supply & installation',
      'Emergency repair services',
      'Tailored equipment maintenance solutions',
      'Preventative inspection for continuous operation'
    ],
    specifications: [
      'Clients: Hospitality, commercial cafeterias, institutional food prep',
      'Equipment: Refrigerated counters, commercial cookers, and appliances'
    ],
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'sustainable-solutions',
    title: 'Sustainable Solutions',
    shortDesc: 'Energy-efficient cold room designs, eco-friendly materials, and advanced automated climate tools to enhance service delivery.',
    fullDesc: 'Innovative cold room designs utilizing advanced insulation and energy-efficient cooling systems, eco-friendly materials, and investments in automated climate control systems and real-time monitoring software.',
    category: 'Sustainability',
    highlights: [
      'Energy-efficient cold room designs',
      'Advanced insulation to reduce energy consumption',
      'Use of eco-friendly materials & sustainable practices',
      'Automated climate control systems & real-time monitoring'
    ],
    specifications: [
      'Goal: Minimize carbon footprint and lower operational costs',
      'Tech: Automated climate controllers and software monitoring'
    ],
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=80',
  }
];

// Strictly from proposal Slide 13 (authentic documented projects only, no filler placeholders)
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-1',
    title: 'Cold Room for Royal Oman Police',
    client: 'Royal Oman Police',
    sector: 'Government Agency',
    highlightMetric: 'Delivered On Time',
    metricDescription: 'Met highest standards of quality and enhanced operational efficiency.',
    overview: 'This project was delivered on time and met the highest standards of quality. The cold room installation not only adhered to stringent specifications but also enhanced the operational efficiency of the Royal Oman Police.',
    keyAchievements: [
      'Delivered strictly on time',
      'Met the highest standards of quality',
      'Adhered to stringent technical specifications',
      'Enhanced operational efficiency for the Royal Oman Police'
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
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
      '15% documented improvement in energy efficiency',
      'Reduced facility operational costs',
      'Contributed directly to client sustainability targets',
      'Appliance repair and system servicing'
    ],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
  }
];

export const CLIENT_LOGOS = [
  { name: 'Royal Oman Police', badge: 'Government' },
  { name: 'Oman Royal Air Force (RAFO)', badge: 'Defense' },
  { name: 'Army Units Across Oman', badge: 'Defense' },
  { name: 'Mohsin Haider Darwish (MHD)', badge: 'Corporate' },
  { name: 'Zawawi Group', badge: 'Corporate' },
  { name: 'Shah Nagardas', badge: 'Corporate' },
  { name: 'Omnivest Group', badge: 'Corporate' },
];

export const WHY_CHOOSE_US_POINTS = [
  {
    title: 'Industry Expertise',
    desc: 'Our team brings decades of combined technical experience, ensuring that we understand the nuances of the industry and can provide tailored solutions to meet our clients\' needs.',
  },
  {
    title: 'Comprehensive Solutions',
    desc: 'We offer a full spectrum of services, from cold rooms to plumbing and electrical maintenance, allowing clients to rely on a single provider for all their operational needs.',
  },
  {
    title: 'Proven Track Record',
    desc: 'Our long-term partnerships with both government agencies and corporate entities demonstrate our reliability and commitment to delivering exceptional service over time.',
  },
  {
    title: 'Competitive Pricing',
    desc: 'We pride ourselves on offering high-quality services at cost-effective rates, ensuring that our clients receive the best value for their investments.',
  },
  {
    title: 'Customer Satisfaction (98%)',
    desc: 'Our commitment to quality has resulted in a 98% positive feedback rate from clients, showcasing our dedication to excellence and customer service.',
  },
  {
    title: 'Sustainable Solutions',
    desc: 'Energy-efficient cold room designs, eco-friendly materials, and investment in automated climate control systems and real-time monitoring software.',
  }
];
