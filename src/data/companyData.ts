export type ServiceIconKey =
  | 'store'
  | 'users'
  | 'warehouse'
  | 'package'
  | 'sparkles'
  | 'briefcase';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'handshake' | 'target';
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'check-circle' | 'briefcase' | 'message-square' | 'map-pin' | 'handshake';
}

export interface ClientItem {
  id: string;
  displayName: string;
  subtitle?: string;
}

export interface ManagementContact {
  id: string;
  role: string;
  name: string;
  email: string;
  initials: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const COMPANY = {
  name: 'KNR ENTERPRISES',
  displayName: 'KNR Enterprises',
  tagline: 'We Supply All Kinds of Manpower',
  taglineUpper: 'WE SUPPLY ALL KINDS OF MANPOWER',
  phoneDisplay: '+91 9346319711',
  phoneHref: 'tel:+919346319711',
  whatsappNumber: '919346319711',
  locationsText: 'Telangana & Andhra Pradesh',
  copyrightYear: 2026,
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Our Clients', href: '#clients' },
  { label: 'Contact Us', href: '#contact' },
];

export const ABOUT_VALUES: ValueItem[] = [
  {
    id: 'reliable-workforce',
    title: 'Reliable Workforce',
    description:
      'Committed to connecting organizations with dependable personnel aligned to day-to-day operational needs.',
    icon: 'shield',
  },
  {
    id: 'professional-coordination',
    title: 'Professional Coordination',
    description:
      'Clear communication, structured follow-up, and attentive coordination with every business we serve.',
    icon: 'handshake',
  },
  {
    id: 'business-focused-solutions',
    title: 'Business-Focused Solutions',
    description:
      'Workforce support thoughtfully structured around each organization’s practical staffing priorities.',
    icon: 'target',
  },
];

// Editable service capability list — update categories here as the portfolio develops.
export const SERVICES: ServiceItem[] = [
  {
    id: 'retail-manpower',
    title: 'Retail Manpower',
    description:
      'Dependable floor, store, and customer-facing support personnel for retail operations.',
    icon: 'store',
  },
  {
    id: 'general-workforce',
    title: 'General Workforce',
    description:
      'Flexible general manpower tailored to routine commercial and organizational requirements.',
    icon: 'users',
  },
  {
    id: 'warehouse-support',
    title: 'Warehouse Support',
    description:
      'Reliable support staff to assist with stock handling, organization, and dispatch workflows.',
    icon: 'warehouse',
  },
  {
    id: 'loading-unloading',
    title: 'Loading and Unloading Staff',
    description:
      'Able manpower for orderly material movement, loading, and unloading activities.',
    icon: 'package',
  },
  {
    id: 'housekeeping-staff',
    title: 'Housekeeping Staff',
    description:
      'Attentive housekeeping personnel to maintain clean, presentable, and orderly premises.',
    icon: 'sparkles',
  },
  {
    id: 'operational-support',
    title: 'Operational Support Staff',
    description:
      'Practical support manpower to help keep daily business operations running smoothly.',
    icon: 'briefcase',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'dependable-workforce',
    title: 'Dependable Workforce',
    description:
      'We focus on supplying suitable manpower according to business requirements.',
    icon: 'check-circle',
  },
  {
    id: 'business-oriented',
    title: 'Business-Oriented Approach',
    description:
      'We understand the importance of workforce availability and operational requirements.',
    icon: 'briefcase',
  },
  {
    id: 'professional-coordination',
    title: 'Professional Coordination',
    description:
      'We value clear communication and smooth coordination with clients.',
    icon: 'message-square',
  },
  {
    id: 'regional-coverage',
    title: 'Regional Service Coverage',
    description:
      'Currently serving businesses across Telangana and Andhra Pradesh.',
    icon: 'map-pin',
  },
  {
    id: 'long-term-relationships',
    title: 'Long-Term Relationships',
    description:
      'We aim to build reliable and lasting relationships with our clients.',
    icon: 'handshake',
  },
];

export const CLIENTS: ClientItem[] = [
  {
    id: 'hypermart-by-zomato',
    displayName: 'HYPERMART',
    subtitle: 'BY ZOMATO',
  },
  {
    id: 'twills',
    displayName: 'TWILLS',
  },
];

export const SERVICE_LOCATIONS = [
  {
    id: 'telangana',
    code: 'TS',
    name: 'Telangana',
    summary:
      'Providing dependable manpower supply and workforce coordination for businesses operating across Telangana.',
  },
  {
    id: 'andhra-pradesh',
    code: 'AP',
    name: 'Andhra Pradesh',
    summary:
      'Supporting commercial, retail, and operational workforce requirements for organizations across Andhra Pradesh.',
  },
] as const;

export const MANAGEMENT_CONTACTS: ManagementContact[] = [
  {
    id: 'founder',
    role: 'Founder',
    name: 'Chityala Nithin Reddy',
    email: 'founder@knr-enterprises.in',
    initials: 'CN',
  },
  {
    id: 'director',
    role: 'Managing Director',
    name: 'Ashwith Reddy Nayini',
    email: 'director@knr-enterprises.in',
    initials: 'AR',
  },
  {
    id: 'co-founder',
    role: 'Co-Founder',
    name: 'Bheemireddy Charan Sai Reddy',
    email: 'Co-founder@knr-enterprises.in',
    initials: 'BC',
  },
];

export const MANPOWER_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  'Multiple Categories',
  'Other Business Requirement',
];

export function buildWhatsAppHref(message?: string): string {
  const base = `https://wa.me/${COMPANY.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
