export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export type CurrencyCode = 'USD' | 'EUR' | 'INR';
export type BillingCycle = 'monthly' | 'annual';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  multiplier: number;
  locale: string;
}

export interface PricingTierData {
  id: string;
  name: string;
  basePrice: number | null;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

export interface PricingConfig {
  currencies: Record<CurrencyCode, CurrencyConfig>;
  annualDiscount: number;
  tiers: PricingTierData[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  descriptor: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface WorkflowStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}
