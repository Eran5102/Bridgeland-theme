export interface Stat {
  value: string;
  numericValue: number;
  prefix?: string;
  suffix: string;
  label: string;
  description: string;
  icon: string;
}

export const stats: Stat[] = [
  {
    value: '200+',
    numericValue: 200,
    suffix: '+',
    label: 'Valuations Completed',
    description: 'Professional 409A and business valuations delivered',
    icon: 'FileCheck',
  },
  {
    value: '$2B+',
    numericValue: 2,
    prefix: '$',
    suffix: 'B+',
    label: 'Assets Valued',
    description: 'Total enterprise value analyzed and assessed',
    icon: 'TrendingUp',
  },
  {
    value: '15+',
    numericValue: 15,
    suffix: '+',
    label: 'Years Experience',
    description: 'Investment banking and financial advisory expertise',
    icon: 'Award',
  },
];

export const trustIndicators = [
  {
    value: '200+',
    label: 'Successful Valuations',
    icon: 'TrendingUp',
  },
  {
    value: '15+ Years',
    label: 'Industry Experience',
    icon: 'Award',
  },
  {
    value: '100%',
    label: 'IRS Compliant',
    icon: 'ShieldCheck',
  },
];
