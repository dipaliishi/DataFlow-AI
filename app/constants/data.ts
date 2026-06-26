import type {
  NavLink,
  Feature,
  WorkflowStep,
  PricingTier,
  Stat,
  Testimonial,
  FAQItem,
  FooterLinkGroup,
  PricingConfig,
} from '@/app/types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export const FEATURES: Feature[] = [
  {
    id: 'automation',
    icon: 'cog',
    title: 'Intelligent Automation',
    description:
      'Automate repetitive data tasks with AI-powered workflows that learn and adapt to your business processes over time.',
  },
  {
    id: 'analytics',
    icon: 'chart-pie',
    title: 'Advanced Analytics',
    description:
      'Unlock deep insights from your data with real-time dashboards, predictive models, and actionable intelligence.',
  },
  {
    id: 'workflow',
    icon: 'arrow-path',
    title: 'Workflow Orchestration',
    description:
      'Design and deploy complex multi-step workflows with our visual editor. No code required.',
  },
  {
    id: 'growth',
    icon: 'arrow-trending-up',
    title: 'Scalable Growth',
    description:
      'Built for enterprise scale. Process millions of records with consistent performance and reliability.',
  },
  {
    id: 'search',
    icon: 'search',
    title: 'Smart Data Discovery',
    description:
      'Find patterns and anomalies in your data automatically. Our AI surfaces insights you might otherwise miss.',
  },
  {
    id: 'integrations',
    icon: 'link',
    title: 'Seamless Integrations',
    description:
      'Connect with 200+ tools and platforms. From databases to APIs, everything works together.',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'connect',
    step: 1,
    title: 'Connect Your Data',
    description:
      'Link your databases, APIs, and third-party services in minutes. Our platform auto-discovers schemas and relationships.',
  },
  {
    id: 'configure',
    step: 2,
    title: 'Configure Workflows',
    description:
      'Use our visual builder to create automation pipelines. Set triggers, conditions, and actions with a drag-and-drop interface.',
  },
  {
    id: 'train',
    step: 3,
    title: 'Train AI Models',
    description:
      'Our platform automatically trains custom models on your data, optimizing for your specific use cases and accuracy targets.',
  },
  {
    id: 'deploy',
    step: 4,
    title: 'Deploy & Monitor',
    description:
      'Launch your workflows to production with one click. Monitor performance, track accuracy, and get alerts in real time.',
  },
];

export const PRICING_CONFIG: PricingConfig = {
  currencies: {
    USD: { code: 'USD', symbol: '$', multiplier: 1, locale: 'en-US' },
    EUR: { code: 'EUR', symbol: '€', multiplier: 0.92, locale: 'en-IE' },
    INR: { code: 'INR', symbol: '₹', multiplier: 83.5, locale: 'en-IN' },
  },
  annualDiscount: 0.8,
  tiers: [
    {
      id: 'starter',
      name: 'Starter',
      basePrice: 49,
      description: 'Perfect for small teams getting started with data automation.',
      features: [
        'Up to 10,000 records/month',
        '5 automated workflows',
        'Basic analytics dashboard',
        'Email support',
        'API access',
      ],
      cta: 'Start Free Trial',
      highlighted: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      basePrice: 149,
      description: 'For growing teams that need advanced automation and insights.',
      features: [
        'Up to 500,000 records/month',
        'Unlimited workflows',
        'Advanced analytics & AI models',
        'Priority support',
        'Custom integrations',
        'Team collaboration',
        'SSO & audit logs',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      basePrice: null,
      description: 'For organizations that need unlimited scale and dedicated support.',
      features: [
        'Unlimited records',
        'Unlimited workflows',
        'Custom AI model training',
        'Dedicated account manager',
        'SLA guarantees',
        'On-premise deployment',
        'Advanced security',
        'Custom contracts',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ],
};

export const STATS: Stat[] = [
  {
    id: 'records',
    value: '2.4B+',
    label: 'Records Processed',
    descriptor: 'Monthly across all clients',
  },
  {
    id: 'uptime',
    value: '99.99%',
    label: 'Uptime SLA',
    descriptor: 'Enterprise-grade reliability',
  },
  {
    id: 'integrations',
    value: '200+',
    label: 'Integrations',
    descriptor: 'Pre-built connectors',
  },
  {
    id: 'companies',
    value: '1,200+',
    label: 'Companies',
    descriptor: 'Trust our platform',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'DataFlow AI transformed how we handle data pipelines. What took our team weeks now runs automatically in hours with better accuracy.',
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'Meridian Analytics',
  },
  {
    id: 't2',
    quote:
      'The workflow orchestration is incredibly intuitive. We deployed 50+ automation pipelines in the first quarter alone.',
    name: 'Marcus Rivera',
    role: 'Head of Data',
    company: 'Nexus Financial',
  },
  {
    id: 't3',
    quote:
      'Enterprise-grade reliability with startup-level speed of iteration. DataFlow AI is the backbone of our data infrastructure.',
    name: 'Anika Patel',
    role: 'CTO',
    company: 'Vertex Health',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'How does DataFlow AI handle data security?',
    answer:
      'All data is encrypted at rest and in transit using AES-256 encryption. We are SOC 2 Type II certified and GDPR compliant. Enterprise plans include options for on-premise deployment and custom security configurations.',
  },
  {
    id: 'faq2',
    question: 'Can I integrate with my existing tools?',
    answer:
      'Yes. DataFlow AI offers 200+ pre-built integrations covering databases, APIs, cloud platforms, and SaaS tools. We also provide a flexible API and webhook system for custom integrations.',
  },
  {
    id: 'faq3',
    question: 'What kind of support do you offer?',
    answer:
      'Starter plans include email support with a 24-hour response time. Professional plans include priority support with a 4-hour response time. Enterprise plans include a dedicated account manager and 24/7 support.',
  },
  {
    id: 'faq4',
    question: 'How long does implementation take?',
    answer:
      'Most teams are up and running within a day. Our onboarding wizard guides you through connecting data sources and creating your first workflow. Enterprise implementations typically take 2–4 weeks.',
  },
  {
    id: 'faq5',
    question: 'Is there a free trial available?',
    answer:
      'Yes. Both the Starter and Professional plans include a 14-day free trial with full access to all features. No credit card required to start.',
  },
];

export const FOOTER_LINKS: FooterLinkGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Integrations', href: '#' },
      { label: 'Changelog', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
      { label: 'Community', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
];

export const TRUSTED_COMPANIES: string[] = [
  'Meridian',
  'Nexus',
  'Vertex',
  'Quantum',
  'Axiom',
  'Polaris',
  'Helix',
  'Cipher',
];
