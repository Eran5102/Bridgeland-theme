export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  priceRange: string;
  timeline: string;
  href: string;
}

export const services: Service[] = [
  {
    id: '409a-valuation',
    title: '409A Valuation',
    description:
      'IRS-compliant equity valuations for stock option programs and financial reporting with 14-day turnaround guarantee.',
    icon: 'Scale',
    priceRange: '$1,750 - $6,750',
    timeline: '1-2 weeks',
    href: '/409a-valuation',
  },
  {
    id: 'company-valuation',
    title: 'Company Valuation',
    description:
      'Comprehensive business valuations for M&A, investment, and strategic planning using industry best practices.',
    icon: 'Building2',
    priceRange: '$5,000 - $15,000',
    timeline: '2-4 weeks',
    href: '/company-valuation',
  },
  {
    id: 'waterfall-analysis',
    title: 'Exit Waterfall Analysis',
    description:
      'Detailed analysis of liquidation preferences and exit distribution scenarios for better decision making.',
    icon: 'BarChart3',
    priceRange: '$1,500 - $5,000',
    timeline: '1-2 weeks',
    href: '/waterfall-analysis',
  },
  {
    id: 'financial-models',
    title: 'Financial Models',
    description:
      'Custom financial models for fundraising, planning, and investment analysis with interactive calculators.',
    icon: 'Calculator',
    priceRange: '$2,000 - $10,000',
    timeline: '2-3 weeks',
    href: '/calculators',
  },
  {
    id: 'digital-asset-valuation',
    title: 'Digital Asset & Crypto Valuation',
    description:
      'Fair value for thinly traded tokens, tokens with no market yet, and large or restricted positions, backed by on-chain evidence.',
    icon: 'Coins',
    priceRange: 'Custom quote',
    timeline: 'Scoped per engagement',
    href: '/digital-asset-valuation',
  },
  {
    id: 'transfer-pricing',
    title: 'Transfer Pricing Studies',
    description:
      'OECD-compliant transfer pricing documentation for cross-border transactions and Israeli tax compliance.',
    icon: 'Globe',
    priceRange: '$5,000 - $15,000',
    timeline: '3-6 weeks',
    href: '/transfer-pricing-studies',
  },
];
