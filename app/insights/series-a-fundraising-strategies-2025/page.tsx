import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, ChevronRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { company } from '@/data/company';

/* --------------------------------------------------------------------------
   Metadata
   -------------------------------------------------------------------------- */
export const metadata: Metadata = {
  title: 'Series A Fundraising Strategies for 2025',
  description:
    'Updated fundraising strategies for the new market conditions, including investor preferences, valuation expectations, and successful pitch tactics for 2025.',
  openGraph: {
    title: 'Series A Fundraising Strategies for 2025 | Bridgeland Advisors',
    description:
      'Updated fundraising strategies for the new market conditions, including investor preferences, valuation expectations, and successful pitch tactics for 2025.',
    type: 'article',
    url: 'https://www.bridgeland-advisors.com/insights/series-a-fundraising-strategies-2025',
  },
  alternates: {
    canonical: 'https://www.bridgeland-advisors.com/insights/series-a-fundraising-strategies-2025',
  },
};

/* --------------------------------------------------------------------------
   Article JSON-LD
   -------------------------------------------------------------------------- */
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Series A Fundraising Strategies for 2025',
  author: {
    '@type': 'Person',
    name: 'Eran Ben Avi',
  },
  datePublished: '2025-01-05',
  dateModified: '2025-01-05',
  description:
    'Updated fundraising strategies for the new market conditions, including investor preferences, valuation expectations, and successful pitch tactics for 2025.',
  publisher: {
    '@type': 'Organization',
    name: 'Bridgeland Advisors',
    url: 'https://www.bridgeland-advisors.com',
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bridgeland-advisors.com/insights/series-a-fundraising-strategies-2025',
  },
};

/* --------------------------------------------------------------------------
   Related Articles
   -------------------------------------------------------------------------- */
const relatedArticles = [
  {
    slug: '2025-startup-valuation-outlook',
    title: '2025 Startup Valuation Outlook: Key Trends Shaping the Market',
    excerpt: 'Key trends for founders and investors as startup valuations are reshaped...',
  },
  {
    slug: 'exit-waterfall-50m-acquisition-case-study',
    title: 'Exit Waterfall Success: A $50M Acquisition Case Study',
    excerpt: 'Real-world analysis of a successful startup exit, including waterfall distribution...',
  },
];

/* --------------------------------------------------------------------------
   Page Component
   -------------------------------------------------------------------------- */
export default function ArticleSeriesAFundraising() {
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
              <li className="text-white font-medium truncate">Series A Fundraising Strategies 2025</li>
            </ol>
          </nav>

          <div className="text-center text-white">
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-gray-900">New</span>
              <span className="rounded-full bg-emerald-400/30 px-3 py-1 text-xs font-semibold text-white">Fundraising</span>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-gold md:text-4xl lg:text-5xl">
              Series A Fundraising Strategies for 2025
            </h1>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-white/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <User className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white">Eran Ben-Avi</p>
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />January 5, 2025</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />13 min read</span>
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
              Updated fundraising strategies for the new market conditions in 2025, including investor
              preferences, valuation expectations, and successful pitch tactics that work in today&apos;s
              more selective funding environment.
            </p>

            <h2>The 2025 Series A Landscape</h2>
            <p>
              The Series A funding environment in 2025 is markedly different from the growth-at-all-costs
              era of 2020-2021. Investors are now prioritizing sustainable unit economics, clear paths to
              profitability, and defensible competitive advantages over pure growth metrics.
            </p>

            <div className="not-prose my-8 rounded-xl border-l-4 border-sky-400 bg-sky-50 p-6">
              <h4 className="mb-2 text-base font-bold text-sky-800">Series A Market Observations:</h4>
              <p className="mb-3 text-xs italic text-gray-500">Note: These are general market trends and can vary significantly by sector, geography, and company specifics.</p>
              <ul className="space-y-2 text-sm text-sky-900/80">
                <li><strong>Round Size:</strong> Varies widely based on sector and growth potential</li>
                <li><strong>Valuations:</strong> Dependent on metrics, market conditions, and competitive dynamics</li>
                <li><strong>Revenue Requirements:</strong> Standards differ across industries and business models</li>
                <li><strong>Timeline:</strong> Fundraising duration varies by market conditions</li>
              </ul>
            </div>

            <h2>What Investors Want to See</h2>
            <p>
              Series A investors in 2025 are conducting deeper due diligence and focusing on fundamentals
              that were often overlooked during the high-growth period of previous years.
            </p>

            <h3>Financial Fundamentals</h3>
            <ul>
              <li><strong>Unit Economics:</strong> Clear LTV/CAC ratios with 3:1 or better</li>
              <li><strong>Path to Profitability:</strong> Visible timeline to break-even, ideally within 18-24 months</li>
              <li><strong>Cash Efficiency:</strong> Demonstrated ability to extend runway through operational improvements</li>
              <li><strong>Revenue Quality:</strong> Recurring, predictable revenue with low churn</li>
            </ul>

            <h3>Market and Product Fit</h3>
            <ul>
              <li><strong>Product-Market Fit Evidence:</strong> Organic growth, customer retention, NPS scores</li>
              <li><strong>Market Size and Opportunity:</strong> TAM analysis with realistic capture potential</li>
              <li><strong>Competitive Differentiation:</strong> Clear value proposition and defensible moats</li>
              <li><strong>Scalability:</strong> Business model that can scale efficiently</li>
            </ul>

            <h2>Building Your Fundraising Strategy</h2>

            <h3>Pre-Fundraising Preparation (6-12 months)</h3>
            <div className="not-prose my-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-emerald-50 p-5">
                <h4 className="mb-3 text-sm font-bold text-emerald-700">Financial Readiness</h4>
                <ul className="space-y-1.5 text-sm text-emerald-900/80">
                  <li>Clean up financial reporting and accounting</li>
                  <li>Implement proper revenue recognition</li>
                  <li>Establish KPI tracking systems</li>
                  <li>Create detailed financial forecasts</li>
                </ul>
              </div>
              <div className="rounded-lg bg-maroon/5 p-5">
                <h4 className="mb-3 text-sm font-bold text-maroon">Team and Operations</h4>
                <ul className="space-y-1.5 text-sm text-gray-700">
                  <li>Build experienced leadership team</li>
                  <li>Establish board of directors/advisors</li>
                  <li>Document processes and procedures</li>
                  <li>Strengthen company culture and values</li>
                </ul>
              </div>
            </div>

            <h2>The Perfect Series A Pitch Deck</h2>
            <p>
              Your pitch deck should tell a compelling story while addressing investors&apos; key concerns
              about market opportunity, execution capability, and financial sustainability.
            </p>

            <blockquote>
              <p>
                &ldquo;The best Series A pitches in 2025 combine vision with pragmatism.
                Investors want to see big thinking supported by solid execution and realistic milestones.&rdquo;
              </p>
              <footer className="text-sm text-gray-500 mt-2">
                &mdash; Series A Partner, <cite>Leading VC Firm</cite>
              </footer>
            </blockquote>

            <h3>Essential Slides for 2025</h3>

            <h4>Slides 1-5: Problem &amp; Solution</h4>
            <ul>
              <li><strong>Problem:</strong> Clearly defined, urgent problem affecting large market</li>
              <li><strong>Solution:</strong> Your unique approach with clear differentiation</li>
              <li><strong>Market:</strong> TAM/SAM/SOM with realistic capture strategy</li>
              <li><strong>Product:</strong> Demo or detailed product overview</li>
              <li><strong>Traction:</strong> Growth metrics and customer validation</li>
            </ul>

            <h4>Slides 6-10: Business Model &amp; Financials</h4>
            <ul>
              <li><strong>Business Model:</strong> Revenue streams and pricing strategy</li>
              <li><strong>Unit Economics:</strong> LTV, CAC, and payback periods</li>
              <li><strong>Financial Projections:</strong> 3-year forecast with key assumptions</li>
              <li><strong>Go-to-Market:</strong> Customer acquisition and retention strategy</li>
              <li><strong>Competition:</strong> Competitive landscape and positioning</li>
            </ul>

            <h2>Valuation and Deal Terms</h2>
            <p>
              Understanding current market valuations and negotiating fair deal terms is crucial for
              a successful Series A fundraise in 2025&apos;s more conservative investment climate.
            </p>

            <h3>Understanding Valuation Approaches</h3>
            <p>
              Valuations vary significantly by sector, business model, growth rate, and market conditions.
              For current market valuations specific to your company&apos;s situation, consult with professional
              valuation advisors who can provide accurate, data-driven assessments based on recent comparable
              transactions and current market conditions.
            </p>

            <h2>Due Diligence Preparation</h2>
            <p>
              Series A due diligence in 2025 is more thorough than ever. Being well-prepared can
              significantly accelerate your fundraising timeline and improve deal terms.
            </p>

            <div className="not-prose my-8 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-6">
              <h4 className="mb-3 text-base font-bold text-amber-800">Due Diligence Checklist</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="mb-2 text-sm font-semibold text-gray-900">Financial Documents:</p>
                  <ul className="space-y-1 text-sm text-amber-900/80">
                    <li>3 years of financial statements</li>
                    <li>Monthly management reports</li>
                    <li>Customer cohort analysis</li>
                    <li>Unit economics models</li>
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold text-gray-900">Legal &amp; Compliance:</p>
                  <ul className="space-y-1 text-sm text-amber-900/80">
                    <li>Cap table and option pool</li>
                    <li>Key customer contracts</li>
                    <li>IP and patent filings</li>
                    <li>Employment agreements</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2>Common Fundraising Mistakes to Avoid</h2>
            <ul>
              <li><strong>Overvaluation:</strong> Pricing yourself out of the market with unrealistic expectations</li>
              <li><strong>Poor Timing:</strong> Fundraising when metrics are declining or during market downturns</li>
              <li><strong>Insufficient Preparation:</strong> Not having data room and materials ready</li>
              <li><strong>Wrong Investors:</strong> Targeting investors who don&apos;t fit your sector or stage</li>
              <li><strong>Neglecting Existing Investors:</strong> Not keeping current investors informed and engaged</li>
            </ul>

            <h2>Post-Funding Success</h2>
            <p>
              A successful Series A is just the beginning. Setting the right foundation post-funding
              is crucial for future growth and subsequent funding rounds.
            </p>

            <h3>First 90 Days Post-Funding</h3>
            <ul>
              <li>Execute on the growth plan presented to investors</li>
              <li>Establish regular board meeting and reporting cadence</li>
              <li>Scale team strategically based on funding milestones</li>
              <li>Begin preparing for Series B metrics and positioning</li>
            </ul>
          </article>

          {/* ---- CTA ---- */}
          <div className="mt-12 rounded-2xl bg-gray-50 p-8">
            <h3 className="font-heading text-xl font-bold text-gray-900">Ready to Start Your Series A Journey?</h3>
            <p className="mt-2 text-gray-600">
              Our team provides comprehensive support for Series A fundraising, from initial valuation
              to pitch deck development and investor introduction preparation.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={company.booking.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 font-semibold text-white transition hover:bg-maroon-dark">
                Schedule Strategy Session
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
