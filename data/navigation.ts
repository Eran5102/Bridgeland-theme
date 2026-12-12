export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      {
        label: '409A Valuation',
        href: '/409a-valuation',
      },
      {
        label: 'Company Valuation',
        href: '/company-valuation',
      },
      {
        label: 'Exit Waterfall Analysis',
        href: '/waterfall-analysis',
      },
      {
        label: 'Digital Assets',
        href: '/digital-asset-valuation',
      },
      {
        label: 'Calculators',
        href: '/calculators',
      },
      {
        label: 'Transfer Pricing Studies',
        href: '/transfer-pricing-studies',
      },
    ],
  },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Insights',
    href: '/insights',
  },
  {
    label: 'Resources',
    href: '/resources',
  },
  {
    label: 'Contact',
    href: '/contact-us',
  },
];

export const footerServices = [
  { label: '409A Valuation', href: '/409a-valuation' },
  { label: 'Company Valuation', href: '/company-valuation' },
  { label: 'Startup Valuation', href: '/startup-valuation' },
  { label: 'Waterfall Analysis', href: '/waterfall-analysis' },
  { label: 'Digital Asset Valuation', href: '/digital-asset-valuation' },
  { label: 'Term Sheet Negotiation', href: '/term-sheet-negotiation' },
];

export const footerResources = [
  { label: 'About Us', href: '/about' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Resource Library', href: '/resources' },
  { label: 'Calculators', href: '/calculators' },
  { label: 'Insights', href: '/blog' },
];

export const footerLegal = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Sitemap', href: '/sitemap' },
];
