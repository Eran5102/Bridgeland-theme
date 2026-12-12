import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, ChevronRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { company } from '@/data/company';

/* --------------------------------------------------------------------------
   Metadata
   -------------------------------------------------------------------------- */
export const metadata: Metadata = {
  title: '2025 Startup Valuation Outlook: Key Trends Shaping the Market',
  description:
    'As we enter 2025, startup valuations are being reshaped by AI adoption, regulatory changes, and evolving investor expectations. Key trends for founders and investors.',
  openGraph: {
    title: '2025 Startup Valuation Outlook | Bridgeland Advisors',
    description:
      'As we enter 2025, startup valuations are being reshaped by AI adoption, regulatory changes, and evolving investor expectations.',
    type: 'article',
    url: 'https://www.bridgeland-advisors.com/insights/2025-startup-valuation-outlook',
  },
  alternates: {
    canonical: 'https://www.bridgeland-advisors.com/insights/2025-startup-valuation-outlook',
  },
};

/* --------------------------------------------------------------------------
   Article JSON-LD
   -------------------------------------------------------------------------- */
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '2025 Startup Valuation Outlook: Key Trends Shaping the Market',
  author: {
    '@type': 'Person',
    name: 'Eran Ben Avi',
  },
  datePublished: '2025-01-15',
  dateModified: '2025-01-15',
  description:
    'As we enter 2025, startup valuations are being reshaped by AI adoption, regulatory changes, and evolving investor expectations.',
  publisher: {
    '@type': 'Organization',
    name: 'Bridgeland Advisors',
    url: 'https://www.bridgeland-advisors.com',
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bridgeland-advisors.com/insights/2025-startup-valuation-outlook',
  },
};

/* --------------------------------------------------------------------------
   Related Articles
   -------------------------------------------------------------------------- */
const relatedArticles = [
  {
    slug: '2025-409a-valuation-changes',
    title: '2025 409A Valuation Changes: What You Need to Know',
    excerpt: 'Recent updates to 409A valuation guidelines and methodologies for 2025...',
  },
  {
    slug: 'ai-impact-startup-valuations',
    title: "AI's Impact on Startup Valuations",
    excerpt: 'How artificial intelligence is reshaping valuation methodologies...',
  },
];

/* --------------------------------------------------------------------------
   Page Component
   -------------------------------------------------------------------------- */
export default function ArticleStartupValuationOutlook() {
  return (
    <>
      <JsonLd schema={articleSchema} />

      {/* ---- Hero ---- */}
      <section className="relative bg-gradient-to-br from-maroon to-maroon-dark py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-white/70">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/insights" className="hover:text-white transition-colors">Insights</Link></li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white font-medium truncate">2025 Startup Valuation Outlook</li>
            </ol>
          </nav>

          <div className="text-center text-white">
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-maroon">Featured Article</span>
              <span className="rounded-full bg-sky-400/30 px-3 py-1 text-xs font-semibold text-white">Market Trends</span>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-gold md:text-4xl lg:text-5xl">
              2025 Startup Valuation Outlook: Key Trends Shaping the Market
            </h1>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-white/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <User className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white">Eran Ben-Avi</p>
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />January 15, 2025</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />12 min read</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Article Content ---- */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <article className="prose prose-lg prose-gray max-w-none prose-headings:font-heading prose-headings:text-gray-900 prose-a:text-maroon prose-a:no-underline hover:prose-a:underline">
            <p className="lead text-xl text-gray-600 !leading-relaxed">
              As we enter 2025, startup valuations are being reshaped by AI adoption, regulatory changes,
              and evolving investor expectations. The landscape has shifted dramatically from the peak
              valuations of 2021, creating both challenges and opportunities for founders and investors alike.
            </p>

            <h2>The New Valuation Reality</h2>
            <p>
              The startup valuation environment in 2025 is characterized by increased scrutiny of fundamentals.
              Gone are the days when growth-at-all-costs mentality drove sky-high valuations. Today&apos;s investors
              are demanding clearer paths to profitability and sustainable unit economics.
            </p>

            <blockquote>
              <p>
                &ldquo;The companies that will thrive in 2025 are those that can demonstrate
                both innovative technology and sound financial fundamentals. The market has matured beyond
                pure growth metrics.&rdquo;
              </p>
              <footer className="text-sm text-gray-500 mt-2">
                &mdash; Eran Ben-Avi, <cite>Bridgeland Advisors</cite>
              </footer>
            </blockquote>

            <h2>AI&apos;s Double-Edged Impact</h2>
            <p>
              Artificial Intelligence is simultaneously creating new valuation opportunities and challenges.
              AI-enabled startups are commanding premium valuations, but investors are becoming more
              sophisticated in distinguishing between genuine AI innovation and &ldquo;AI-washing.&rdquo;
            </p>

            <ul>
              <li><strong>Premium for Real AI:</strong> Genuine AI companies with proprietary datasets and algorithms are seeing 20-30% valuation premiums</li>
              <li><strong>Scrutiny Increases:</strong> Investors are demanding proof of AI differentiation beyond using third-party APIs</li>
              <li><strong>New Metrics:</strong> Traditional SaaS metrics are being supplemented with AI-specific KPIs like model accuracy and data quality</li>
            </ul>

            <h2>Regulatory Environment Changes</h2>
            <p>
              New SEC regulations and international compliance requirements are affecting how private companies
              approach valuations. Enhanced disclosure requirements mean that valuation methodologies need
              to be more robust and defensible than ever before.
            </p>

            <div className="not-prose my-8 rounded-xl border-l-4 border-maroon bg-maroon/5 p-6">
              <h4 className="mb-3 text-base font-bold text-maroon">Key Regulatory Updates for 2025:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>Enhanced 409A valuation documentation requirements</li>
                <li>New fair value measurement standards for private equity accounting</li>
                <li>Increased scrutiny of illiquid investment valuations</li>
              </ul>
            </div>

            <h2>Sector-Specific Trends</h2>

            <h3>Healthcare Technology</h3>
            <p>
              Healthcare startups are benefiting from post-pandemic digitization trends, with telemedicine
              and health data analytics companies seeing sustained high valuations.
            </p>

            <h3>Financial Technology</h3>
            <p>
              Fintech valuations have normalized after the 2021-2022 correction, with embedded finance
              and regulatory technology (RegTech) showing particular strength.
            </p>

            <h3>Climate Technology</h3>
            <p>
              Climate tech continues to attract premium valuations as ESG considerations become central
              to investment decisions and regulatory requirements tighten.
            </p>

            <h2>Best Practices for 2025</h2>

            <div className="not-prose my-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-emerald-50 p-5">
                <h4 className="mb-3 text-sm font-bold text-emerald-700">For Founders</h4>
                <ul className="space-y-1.5 text-sm text-emerald-900/80">
                  <li>Focus on unit economics and path to profitability</li>
                  <li>Prepare comprehensive data rooms early</li>
                  <li>Understand sector-specific valuation metrics</li>
                  <li>Document AI/technology differentiation clearly</li>
                </ul>
              </div>
              <div className="rounded-lg bg-sky-50 p-5">
                <h4 className="mb-3 text-sm font-bold text-sky-700">For Investors</h4>
                <ul className="space-y-1.5 text-sm text-sky-900/80">
                  <li>Implement robust due diligence processes</li>
                  <li>Develop AI-specific evaluation frameworks</li>
                  <li>Consider regulatory compliance costs</li>
                  <li>Focus on sustainable competitive advantages</li>
                </ul>
              </div>
            </div>

            <h2>Looking Ahead</h2>
            <p>
              The startup valuation landscape in 2025 rewards companies that combine innovative technology
              with sound business fundamentals. While the era of easy money is over, opportunities abound
              for companies that can demonstrate clear value creation and sustainable growth models.
            </p>
            <p>
              As we move through 2025, we expect to see continued convergence toward rational valuation
              methodologies that balance growth potential with financial discipline. The companies that
              master this balance will be the success stories of the next decade.
            </p>
          </article>

          {/* ---- CTA ---- */}
          <div className="mt-12 rounded-2xl bg-gray-50 p-8">
            <h3 className="font-heading text-xl font-bold text-gray-900">Need Help with Your Startup Valuation?</h3>
            <p className="mt-2 text-gray-600">
              Our team provides comprehensive valuation services tailored to the current market environment.
              From 409A valuations to strategic advisory, we help startups navigate the complex valuation landscape.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={company.booking.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 font-semibold text-white transition hover:bg-maroon-dark">
                Schedule Consultation
              </a>
              <Link href="/insights" className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:border-maroon hover:text-maroon">
                <ArrowLeft className="h-4 w-4" />Back to Insights
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Related Articles ---- */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-gray-900">Related Articles</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {relatedArticles.map((a) => (
              <Link key={a.slug} href={`/insights/${a.slug}`} className="group rounded-xl bg-white p-5 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg">
                <h3 className="font-heading text-base font-bold text-gray-900 group-hover:text-maroon transition-colors">{a.title}</h3>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">{a.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
