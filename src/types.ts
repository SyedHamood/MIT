export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  organization: string;
  phone?: string;
  emailVerified?: boolean;
  createdAt: string;
}

export type EnquiryStatus = 'new' | 'reviewing' | 'contacted' | 'resolved' | 'archived';
export type EnquiryPriority = 'standard' | 'priority' | 'emergency';

export interface Enquiry {
  id: string;
  clientName: string;
  company: string;
  email: string;
  phone: string;
  serviceType: string;
  projectScope: string;
  priority: EnquiryPriority;
  message: string;
  status: EnquiryStatus;
  notes?: string[];
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: string;
  highlights: string[];
  specifications: string[];
  image: string;
  badge?: string;
  keyTakeaway?: string;
  isSmallerService?: boolean;
}

export interface WhyChooseUsPoint {
  title: string;
  takeaway: string;
  desc: string;
  badge?: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  organization: string;
  quote: string;
  rating: number;
  projectType: string;
  location: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  client: string;
  sector: string;
  highlightMetric: string;
  metricDescription: string;
  overview: string;
  keyAchievements: string[];
  image: string;
}
