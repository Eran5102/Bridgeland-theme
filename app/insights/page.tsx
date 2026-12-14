import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Newspaper, BookOpen, TrendingUp, Shield, Wrench } from 'lucide-react';
import { company } from '@/data/company';

/* --------------------------------------------------------------------------
   Metadata
   -------------------------------------------------------------------------- */
export const metadata: Metadata = {
  title: 'Insights & Analysis',
  description:
    'Expert perspectives on valuation, venture capital, and startup finance. Stay informed with our analysis of market trends, regulatory changes, and best practices in financial advisory.',
  openGraph: {
    title: 'Insights & Analysis | Bridgeland Advisors',
    description:
      'Expert perspectives on valuation, venture capital, and startup finance from Bridgeland Advisors.',
    url: 'https://www.bridgeland-advisors.com/insights',
  },
  alternates: {
    canonical: 'https://www.bridgeland-advisors.com/insights',
  },
};

/* --------------------------------------------------------------------------
   Article Data
   -------------------------------------------------------------------------- */
interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  categoryColor: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

const featuredArticle: Article = {
  slug: '2025-startup-valuation-outlook',
  title: '2025 Startup Valuation Outlook: Key Trends Shaping the Market',
  excerpt:
    'As we enter 2025, startup valuations are being reshaped by AI adoption, regulatory changes, and evolving investor expectations. Here\'s what founders and investors need to know about the new valuation landscape.',
  date: 'January 15, 2025',
  readTime: '12 min read',
  category: 'Market Trends',
  categoryColor: 'bg-sky-100 text-sky-700',
  isFeatured: true,
};

const articles: Article[] = [
  {
    slug: "409a-after-safe",
    title: "Do You Need a 409A Valuation After Raising a SAFE?",
    excerpt:
      "Raised on a SAFE and planning option grants? When you need a 409A, why your SAFE cap isn't your strike price, and what to send your appraiser.",
    date: 'Dec 14, 2026',
    readTime: "3 min read",
    category: '409A',
    categoryColor: 'bg-maroon/10 text-maroon',
    isNew: true,
  },
  {
    slug: "pre-seed-409a-first-option-grant",
    title: "Does a Pre-Seed Startup Need a 409A? Timing Your First Option Grant",
    excerpt:
      "You don't need a 409A to incorporate or raise a SAFE. You do before your first option grant. What triggers it, the options, and a pre-grant checklist.",
    date: 'Dec 14, 2026',
    readTime: "3 min read",
    category: '409A',
    categoryColor: 'bg-maroon/10 text-maroon',
    isNew: true,
  },
  {
    slug: "409a-israeli-startups",
    title: "409A for Israeli Startups: What Changes When You Hire Your First US Employee",
    excerpt:
      "Section 102 covers your Israeli team, not US hires. When an Israeli startup needs a 409A, why two strike prices can be normal, and how to set it up.",
    date: 'Dec 14, 2026',
    readTime: "3 min read",
    category: '409A',
    categoryColor: 'bg-maroon/10 text-maroon',
    isNew: true,
  },
  {
    slug: "409a-valuation-cost",
    title: "How Much Does a 409A Valuation Cost in 2026? Prices by Stage, and What Drives Them",
    excerpt:
      "409A prices in 2026 by stage, what pushes a quote up, why \"free\" 409As aren't free, and six questions to ask before you pick a valuation provider.",
    date: 'Dec 14, 2026',
    readTime: "3 min read",
    category: '409A',
    categoryColor: 'bg-maroon/10 text-maroon',
    isNew: true,
  },
  {
    slug: "options-without-valid-409a",
    title: "Granted Options Without a Valid 409A? What It Means for Your Team and How to Fix It",
    excerpt:
      "No 409A, an expired one, or a round since your last valuation? What it means for employees' taxes, how founders fix it, and what resets the 12 months.",
    date: 'Dec 14, 2026',
    readTime: "3 min read",
    category: '409A',
    categoryColor: 'bg-maroon/10 text-maroon',
    isNew: true,
  },
  {
    slug: 'ai-impact-startup-valuations',
    title: "AI's Impact on Startup Valuations: The 2025 Reality",
    excerpt:
      'How artificial intelligence is reshaping valuation methodologies and what it means for startup founders seeking funding in the AI-driven economy of 2025.',
    date: 'Jan 10, 2025',
    readTime: '11 min read',
    category: 'Market Trends',
    categoryColor: 'bg-sky-100 text-sky-700',
    isNew: true,
  },
  {
    slug: '2025-409a-valuation-changes',
    title: '2025 409A Valuation Changes: What You Need to Know',
    excerpt:
      'Recent updates to 409A valuation guidelines and methodologies for 2025, including new requirements for tech companies and AI-focused businesses.',
    date: 'Jan 8, 2025',
    readTime: '9 min read',
    category: '409A',
    categoryColor: 'bg-maroon/10 text-maroon',
    isNew: true,
  },
  {
    slug: 'series-a-fundraising-strategies-2025',
    title: 'Series A Fundraising Strategies for 2025',
    excerpt:
      'Updated fundraising strategies for the new market conditions, including investor preferences, valuation expectations, and successful pitch tactics for 2025.',
    date: 'Jan 5, 2025',
    readTime: '13 min read',
    category: 'Fundraising',
    categoryColor: 'bg-emerald-100 text-emerald-700',
    isNew: true,
  },
  {
    slug: 'advanced-dcf-modeling-tech-startups',
    title: 'Advanced DCF Modeling for Tech Startups',
    excerpt:
      'Modern discounted cash flow techniques specifically designed for technology companies, including SaaS metrics and AI-enabled businesses.',
    date: 'Jan 3, 2025',
    readTime: '15 min read',
    category: 'Tools & Methods',
    categoryColor: 'bg-gray-100 text-gray-700',
    isNew: true,
  },
  {
    slug: 'exit-waterfall-50m-acquisition-case-study',
    title: 'Exit Waterfall Success: A $50M Acquisition Case Study',
    excerpt:
      'Real-world analysis of a successful startup exit, including waterfall distribution, investor returns, and key lessons for founders planning their exit strategy.',
    date: 'Dec 30, 2024',
    readTime: '16 min read',
    category: 'Case Study',
    categoryColor: 'bg-purple-100 text-purple-700',
    isNew: true,
  },
  {
    slug: '2025-sec-updates-private-markets',
    title: '2025 SEC Updates: Impact on Private Markets',
    excerpt:
      'Latest SEC regulatory changes affecting private company valuations, reporting requirements, and compliance obligations for startups and investors.',
    date: 'Dec 28, 2024',
    readTime: '10 min read',
    category: 'Regulations',
    categoryColor: 'bg-amber-100 text-amber-700',
    isNew: true,
  },
];

/* --------------------------------------------------------------------------
   Page Component
   -------------------------------------------------------------------------- */
export default function InsightsPage() {
  return (
    <>
      {/* ---- Hero Section ---- */}
      <section className="relative bg-gradient-to-br from-maroon to-maroon-dark py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3 lg:items-center">
            <div className="lg:col-span-2 text-white">
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-maroon">
                  Expert Insights
                </span>
                <span className="inline-block rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-gray-900">
                  Market Analysis
                </span>
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-gold md:text-5xl lg:text-6xl">
                Insights &amp; Analysis
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
                Expert perspectives on valuation, venture capital, and startup
                finance. Stay informed with our analysis of market trends,
                regulatory changes, and best practices in financial advisory.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#latest"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-maroon shadow-lg transition hover:bg-gray-50"
                >
                  <Newspaper className="h-5 w-5" />
                  Latest Articles
                </a>
              </div>
            </div>

            {/* Stats card */}
            <div className="rounded-2xl bg-white p-6 shadow-xl lg:mt-0">
              <h2 className="mb-4 text-lg font-bold text-maroon">
                Insights Library
              </h2>
              <dl className="space-y-3 text-sm">
                {[
                  ['Published Articles', '25+ Posts'],
                  ['Categories', '6 Topics'],
                  ['Publishing', 'Weekly'],
                  ['Reader Focus', 'Professionals'],
                  ['Expertise', '15+ Years'],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <dt className="text-gray-600">{label}</dt>
                    <dd className="font-semibold text-gray-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Featured Article ---- */}
      <section id="latest" className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-xl">
            <div className="p-8 md:p-10">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-maroon px-3 py-1 text-xs font-semibold text-white">
                  Featured
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${featuredArticle.categoryColor}`}>
                  {featuredArticle.category}
                </span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-gray-900 md:text-3xl">
                {featuredArticle.title}
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-gray-600">
                {featuredArticle.excerpt}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-white">
                  <span className="text-sm font-bold">EB</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Eran Ben-Avi
                  </p>
                  <p className="text-sm text-gray-500">
                    {featuredArticle.date} &bull; {featuredArticle.readTime}
                  </p>
                </div>
              </div>
              <Link
                href={`/insights/${featuredArticle.slug}`}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-maroon px-6 py-3 font-semibold text-white transition hover:bg-maroon-dark"
              >
                Read Full Article
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Articles Grid ---- */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Recent Insights
            </h2>
            <p className="mt-3 text-lg text-gray-600">
              Expert analysis and practical guidance for startup founders and
              investors
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    {article.isNew && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                        New
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${article.categoryColor}`}
                    >
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {article.date}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-gray-900 group-hover:text-maroon transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {article.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-maroon group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Newsletter CTA ---- */}
      <section className="bg-gradient-to-br from-maroon to-maroon-dark py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center text-white sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-gold md:text-4xl">
            Stay Informed
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">
            Get our latest insights, market analysis, and expert guidance
            delivered to your inbox. Join 500+ startup founders and investors who
            rely on our expertise.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/80">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              <span className="text-sm">Market Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              <span className="text-sm">Expert Insights</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              <span className="text-sm">Practical Tools</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span className="text-sm">Regulatory Updates</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Bottom CTA ---- */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-gray-900 md:text-3xl">
            Need Expert Guidance?
          </h2>
          <p className="mt-3 text-lg text-gray-600">
            While our insights provide valuable perspectives, personalized advice
            can make the difference in your specific situation. Let&apos;s
            discuss your needs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={company.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-maroon px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-maroon-dark"
            >
              Schedule Consultation
            </a>
            <a
              href="tel:+972-50-6842937"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-maroon px-6 py-3 font-semibold text-maroon transition hover:bg-maroon hover:text-white"
            >
              Call +972-50-6842937
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
