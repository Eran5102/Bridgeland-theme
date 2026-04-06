export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration: string;
  icon: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Initial Consultation',
    description:
      'Understanding business objectives and valuation requirements',
    duration: 'Day 1',
    icon: 'Handshake',
  },
  {
    step: 2,
    title: 'Engagement Letter',
    description:
      'Formal agreement outlining scope, timeline, and deliverables',
    duration: 'Day 1-2',
    icon: 'FileSignature',
  },
  {
    step: 3,
    title: 'Data Collection',
    description:
      'Gathering financial statements, cap tables, and business documents',
    duration: 'Day 2-3',
    icon: 'Database',
  },
  {
    step: 4,
    title: 'Market Research',
    description: 'Industry analysis and comparable company research',
    duration: 'Day 3-5',
    icon: 'Search',
  },
  {
    step: 5,
    title: 'Financial Modeling',
    description:
      'DCF analysis and valuation model development using AICPA guidelines',
    duration: 'Day 6-9',
    icon: 'Calculator',
  },
  {
    step: 6,
    title: 'Valuation Analysis',
    description:
      'Multiple methodology analysis and discount calculations',
    duration: 'Day 10-11',
    icon: 'BarChart3',
  },
  {
    step: 7,
    title: 'Draft Report',
    description:
      'Comprehensive draft report preparation and internal review',
    duration: 'Day 12-13',
    icon: 'FileText',
  },
  {
    step: 8,
    title: 'Final Delivery',
    description:
      'Client review, final report, and certificate delivery',
    duration: 'Day 14',
    icon: 'Award',
  },
];

export const processGuarantees = [
  {
    title: '14 Days',
    subtitle: 'Guaranteed Turnaround',
    icon: 'Clock',
  },
  {
    title: 'Audit Defense',
    subtitle: 'Included Support',
    icon: 'Shield',
  },
  {
    title: 'IRS Compliant',
    subtitle: 'Certified Methodology',
    icon: 'BadgeCheck',
  },
];
