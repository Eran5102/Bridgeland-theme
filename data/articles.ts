export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
}

export const articles: Article[] = [
  {
    slug: '2025-startup-valuation-outlook',
    title: '2025 Startup Valuation Outlook: Key Trends Shaping the Market',
    description:
      'As we enter 2025, startup valuations are being reshaped by AI adoption, regulatory changes, and evolving investor expectations. Here\'s what founders and investors need to know about the new valuation landscape.',
    category: 'Market Trends',
    date: 'January 15, 2025',
    readTime: '12 min read',
    author: 'Eran Ben-Avi',
    featured: true,
  },
  {
    slug: 'ai-impact-startup-valuations',
    title: "AI's Impact on Startup Valuations: The 2025 Reality",
    description:
      'How artificial intelligence is reshaping valuation methodologies and what it means for startup founders seeking funding in the AI-driven economy of 2025.',
    category: 'Market Trends',
    date: 'January 10, 2025',
    readTime: '11 min read',
    author: 'Eran Ben-Avi',
  },
  {
    slug: '2025-409a-valuation-changes',
    title: '2025 409A Valuation Changes: What You Need to Know',
    description:
      'Recent updates to 409A valuation guidelines and methodologies for 2025, including new requirements for tech companies and AI-focused businesses.',
    category: '409A',
    date: 'January 8, 2025',
    readTime: '9 min read',
    author: 'Eran Ben-Avi',
  },
  {
    slug: 'series-a-fundraising-strategies-2025',
    title: 'Series A Fundraising Strategies for 2025',
    description:
      'Updated fundraising strategies for the new market conditions, including investor preferences, valuation expectations, and successful pitch tactics for 2025.',
    category: 'Fundraising',
    date: 'January 5, 2025',
    readTime: '13 min read',
    author: 'Eran Ben-Avi',
  },
  {
    slug: 'advanced-dcf-modeling-tech-startups',
    title: 'Advanced DCF Modeling for Tech Startups',
    description:
      'Modern discounted cash flow techniques specifically designed for technology companies, including SaaS metrics and AI-enabled businesses.',
    category: 'Tools',
    date: 'January 3, 2025',
    readTime: '15 min read',
    author: 'Eran Ben-Avi',
  },
  {
    slug: 'exit-waterfall-50m-acquisition-case-study',
    title: 'Exit Waterfall Success: A $50M Acquisition Case Study',
    description:
      'Real-world analysis of a successful startup exit, including waterfall distribution, investor returns, and key lessons for founders planning their exit strategy.',
    category: 'Case Study',
    date: 'December 30, 2024',
    readTime: '16 min read',
    author: 'Eran Ben-Avi',
  },
  {
    slug: '2025-sec-updates-private-markets',
    title: '2025 SEC Updates: Impact on Private Markets',
    description:
      'Latest SEC regulatory changes affecting private company valuations, reporting requirements, and compliance obligations for startups and investors.',
    category: 'Regulations',
    date: 'December 28, 2024',
    readTime: '10 min read',
    author: 'Eran Ben-Avi',
  },
];
