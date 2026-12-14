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
    slug: "409a-after-safe",
    title: "Do You Need a 409A Valuation After Raising a SAFE?",
    description:
      "Raised on a SAFE and planning option grants? When you need a 409A, why your SAFE cap isn't your strike price, and what to send your appraiser.",
    category: '409A',
    date: 'December 14, 2026',
    readTime: "3 min read",
    author: 'Eran Ben-Avi',
  },
  {
    slug: "pre-seed-409a-first-option-grant",
    title: "Does a Pre-Seed Startup Need a 409A? Timing Your First Option Grant",
    description:
      "You don't need a 409A to incorporate or raise a SAFE. You do before your first option grant. What triggers it, the options, and a pre-grant checklist.",
    category: '409A',
    date: 'December 14, 2026',
    readTime: "3 min read",
    author: 'Eran Ben-Avi',
  },
  {
    slug: "409a-israeli-startups",
    title: "409A for Israeli Startups: What Changes When You Hire Your First US Employee",
    description:
      "Section 102 covers your Israeli team, not US hires. When an Israeli startup needs a 409A, why two strike prices can be normal, and how to set it up.",
    category: '409A',
    date: 'December 14, 2026',
    readTime: "3 min read",
    author: 'Eran Ben-Avi',
  },
  {
    slug: "409a-valuation-cost",
    title: "How Much Does a 409A Valuation Cost in 2026? Prices by Stage, and What Drives Them",
    description:
      "409A prices in 2026 by stage, what pushes a quote up, why \"free\" 409As aren't free, and six questions to ask before you pick a valuation provider.",
    category: '409A',
    date: 'December 14, 2026',
    readTime: "3 min read",
    author: 'Eran Ben-Avi',
  },
  {
    slug: "options-without-valid-409a",
    title: "Granted Options Without a Valid 409A? What It Means for Your Team and How to Fix It",
    description:
      "No 409A, an expired one, or a round since your last valuation? What it means for employees' taxes, how founders fix it, and what resets the 12 months.",
    category: '409A',
    date: 'December 14, 2026',
    readTime: "3 min read",
    author: 'Eran Ben-Avi',
  },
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
