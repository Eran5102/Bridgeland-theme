import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, ChevronRight, AlertTriangle } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { company } from '@/data/company';

/* --------------------------------------------------------------------------
   Metadata
   -------------------------------------------------------------------------- */
export const metadata: Metadata = {
  title: 'Exit Waterfall Success: A $50M Acquisition Case Study',
  description:
    'Illustrative case study demonstrating waterfall distributions in startup acquisitions, including waterfall analysis, investor returns, and key lessons for founders.',
  openGraph: {
    title: 'Exit Waterfall Success: A $50M Acquisition Case Study | Bridgeland Advisors',
    description:
      'Illustrative case study demonstrating waterfall distributions in startup acquisitions, including waterfall analysis, investor returns, and key lessons for founders.',
    type: 'article',
    url: 'https://www.bridgeland-advisors.com/insights/exit-waterfall-50m-acquisition-case-study',
  },
  alternates: {
    canonical: 'https://www.bridgeland-advisors.com/insights/exit-waterfall-50m-acquisition-case-study',
  },
};

/* --------------------------------------------------------------------------
   Article JSON-LD
   -------------------------------------------------------------------------- */
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Exit Waterfall Success: A $50M Acquisition Case Study',
  author: {
    '@type': 'Person',
    name: 'Eran Ben Avi',
  },
  datePublished: '2024-12-30',
  dateModified: '2024-12-30',
  description:
    'Illustrative case study demonstrating waterfall distributions in startup acquisitions, including waterfall analysis, investor returns, and key lessons for founders.',
  publisher: {
    '@type': 'Organization',
    name: 'Bridgeland Advisors',
    url: 'https://www.bridgeland-advisors.com',
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bridgeland-advisors.com/insights/exit-waterfall-50m-acquisition-case-study',
  },
};

/* --------------------------------------------------------------------------
   Related Articles
   -------------------------------------------------------------------------- */
const relatedArticles = [
  {
    slug: 'series-a-fundraising-strategies-2025',
    title: 'Series A Fundraising Strategies for 2025',
    excerpt: 'Updated fundraising strategies for the new market conditions...',
  },
  {
    slug: '2025-startup-valuation-outlook',
    title: '2025 Startup Valuation Outlook: Key Trends Shaping the Market',
    excerpt: 'Key trends for founders and investors as startup valuations are reshaped...',
  },
];

/* --------------------------------------------------------------------------
   Page Component
   -------------------------------------------------------------------------- */
export default function ArticleExitWaterfall() {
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
              <li className="text-white font-medium truncate">Exit Waterfall Case Study</li>
            </ol>
          </nav>

          <div className="text-center text-white">
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-gray-900">New</span>
              <span className="rounded-full bg-purple-400/30 px-3 py-1 text-xs font-semibold text-white">Case Study</span>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-gold md:text-4xl lg:text-5xl">
              Exit Waterfall Success: A $50M Acquisition Case Study
            </h1>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-white/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <User className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white">Eran Ben-Avi</p>
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />December 30, 2024</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />16 min read</span>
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
          {/* Disclaimer */}
          <div className="mb-8 flex gap-4 rounded-xl border border-amber-300 bg-amber-50 p-5">
            <AlertTriangle className="h-6 w-6 flex-shrink-0 text-amber-600" />
            <div>
              <h4 className="text-base font-bold text-amber-900">Illustrative Case Study</h4>
              <p className="mt-1 text-sm text-amber-800">
                This is a <strong>hypothetical case study</strong> created for educational purposes to demonstrate
                waterfall analysis concepts. The company, financials, and individuals mentioned are fictional.
                For actual valuation and exit planning services, please{' '}
                <a href={company.booking.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline hover:text-amber-600">
                  contact our team
                </a>.
              </p>
            </div>
          </div>

          <article className="prose prose-lg prose-gray max-w-none prose-headings:font-heading prose-headings:text-gray-900 prose-a:text-maroon prose-a:no-underline hover:prose-a:underline">
            <p className="lead text-xl text-gray-600 !leading-relaxed">
              This illustrative case study demonstrates how waterfall distributions work in startup acquisitions,
              showing how proper planning and waterfall modeling can maximize value for all stakeholders.
            </p>

            <div className="not-prose my-8 rounded-xl border-l-4 border-sky-400 bg-sky-50 p-6">
              <h4 className="mb-3 text-base font-bold text-sky-800">Illustrative Case Overview</h4>
              <ul className="space-y-2 text-sm text-sky-900/80">
                <li><strong>Fictional Company:</strong> TechFlow Solutions (example SaaS platform)</li>
                <li><strong>Acquisition Price:</strong> $50 million cash + earnout</li>
                <li><strong>Timeline:</strong> Seed to exit in 6 years</li>
                <li><strong>Total Funding Raised:</strong> $12 million across 3 rounds</li>
              </ul>
            </div>

            <h2>Company Background and Growth Journey</h2>
            <p>
              TechFlow Solutions was founded in 2018 as a workflow automation platform targeting small
              and medium businesses. The company&apos;s journey from seed funding to a successful $50M exit
              provides valuable insights into effective exit planning and waterfall optimization.
            </p>

            <h3>Funding History</h3>
            <div className="not-prose my-8 overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Round</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Date</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Amount</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Valuation</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Lead Investor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-3 text-gray-900">Seed</td>
                    <td className="px-4 py-3 text-gray-600">Q2 2018</td>
                    <td className="px-4 py-3 text-gray-600">$1.5M</td>
                    <td className="px-4 py-3 text-gray-600">$6M pre</td>
                    <td className="px-4 py-3 text-gray-600">Seed Fund Alpha</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-900">Series A</td>
                    <td className="px-4 py-3 text-gray-600">Q1 2020</td>
                    <td className="px-4 py-3 text-gray-600">$5M</td>
                    <td className="px-4 py-3 text-gray-600">$15M pre</td>
                    <td className="px-4 py-3 text-gray-600">Growth Ventures</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-900">Series B</td>
                    <td className="px-4 py-3 text-gray-600">Q3 2022</td>
                    <td className="px-4 py-3 text-gray-600">$8M</td>
                    <td className="px-4 py-3 text-gray-600">$25M pre</td>
                    <td className="px-4 py-3 text-gray-600">Tech Capital Partners</td>
                  </tr>
                  <tr className="bg-emerald-50">
                    <td className="px-4 py-3 font-semibold text-emerald-800">Exit</td>
                    <td className="px-4 py-3 text-emerald-700">Q4 2024</td>
                    <td className="px-4 py-3 text-emerald-700">$50M</td>
                    <td className="px-4 py-3 text-emerald-700">$50M</td>
                    <td className="px-4 py-3 text-emerald-700">Enterprise Corp</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Waterfall Analysis and Distribution</h2>
            <p>
              The waterfall analysis reveals how the $50M acquisition price was distributed among
              different stakeholder classes, demonstrating the importance of understanding liquidation
              preferences and participation rights.
            </p>

            <h3>Capital Structure at Exit</h3>
            <div className="not-prose my-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-5">
                <h4 className="mb-3 text-sm font-bold text-maroon">Investor Shares</h4>
                <ul className="space-y-1.5 text-sm text-gray-600">
                  <li>Series B Preferred: 24% (1.0x non-participating)</li>
                  <li>Series A Preferred: 22% (1.0x non-participating)</li>
                  <li>Seed Preferred: 12% (1.0x participating 20% cap)</li>
                  <li className="font-semibold text-gray-900">Total Investor Ownership: 58%</li>
                </ul>
              </div>
              <div className="rounded-lg border border-gray-200 p-5">
                <h4 className="mb-3 text-sm font-bold text-emerald-600">Employee/Founder Shares</h4>
                <ul className="space-y-1.5 text-sm text-gray-600">
                  <li>Founder Common: 28%</li>
                  <li>Employee Options: 12%</li>
                  <li>Advisor Options: 2%</li>
                  <li className="font-semibold text-gray-900">Total Employee/Founder: 42%</li>
                </ul>
              </div>
            </div>

            <h3>Waterfall Calculation Step-by-Step</h3>
            <div className="not-prose my-8 rounded-xl bg-gray-50 p-6">
              <h4 className="mb-4 text-base font-bold text-gray-900">Distribution Waterfall ($50M Total)</h4>

              <div className="mb-6 border-b border-gray-200 pb-4">
                <p className="mb-2 text-sm font-bold text-gray-900">Step 1: Liquidation Preferences</p>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>Series B: $8M (1.0x preference satisfied)</li>
                  <li>Series A: $5M (1.0x preference satisfied)</li>
                  <li>Seed: $1.5M (1.0x preference satisfied)</li>
                  <li className="font-semibold text-gray-900">Remaining for distribution: $35.5M</li>
                </ul>
              </div>

              <div className="mb-6 border-b border-gray-200 pb-4">
                <p className="mb-2 text-sm font-bold text-gray-900">Step 2: Participating Preferred (Seed only)</p>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>Seed participation: 12% x $35.5M = $4.26M</li>
                  <li>Capped at 20% of original investment: $0.3M</li>
                  <li className="font-semibold text-gray-900">Seed total: $1.5M + $0.3M = $1.8M</li>
                  <li className="font-semibold text-gray-900">Remaining: $35.2M</li>
                </ul>
              </div>

              <div>
                <p className="mb-2 text-sm font-bold text-gray-900">Step 3: Pro-Rata Distribution of Remaining</p>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>Common shareholders: 42% x $35.2M = $14.78M</li>
                  <li>Series B (as-if-converted): 24% x $35.2M = $8.45M</li>
                  <li>Series A (as-if-converted): 22% x $35.2M = $7.74M</li>
                  <li>Seed (as-if-converted): 12% x $35.2M = $4.22M</li>
                </ul>
              </div>
            </div>

            <h2>Final Distribution Summary</h2>
            <div className="not-prose my-8 overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200 bg-gray-50">
                    <th className="px-3 py-3 text-left font-semibold text-gray-900">Investor Class</th>
                    <th className="px-3 py-3 text-left font-semibold text-gray-900">Liq. Pref</th>
                    <th className="px-3 py-3 text-left font-semibold text-gray-900">Participation</th>
                    <th className="px-3 py-3 text-left font-semibold text-gray-900">Pro-Rata</th>
                    <th className="px-3 py-3 text-left font-semibold text-gray-900">Total</th>
                    <th className="px-3 py-3 text-left font-semibold text-gray-900">Multiple</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-3 py-3 text-gray-900">Series B</td>
                    <td className="px-3 py-3 text-gray-600">$8.0M</td>
                    <td className="px-3 py-3 text-gray-600">-</td>
                    <td className="px-3 py-3 text-gray-600">$8.45M</td>
                    <td className="px-3 py-3 font-semibold text-gray-900">$16.45M</td>
                    <td className="px-3 py-3 font-semibold text-gray-900">2.1x</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 text-gray-900">Series A</td>
                    <td className="px-3 py-3 text-gray-600">$5.0M</td>
                    <td className="px-3 py-3 text-gray-600">-</td>
                    <td className="px-3 py-3 text-gray-600">$7.74M</td>
                    <td className="px-3 py-3 font-semibold text-gray-900">$12.74M</td>
                    <td className="px-3 py-3 font-semibold text-gray-900">2.5x</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 text-gray-900">Seed</td>
                    <td className="px-3 py-3 text-gray-600">$1.5M</td>
                    <td className="px-3 py-3 text-gray-600">$0.3M</td>
                    <td className="px-3 py-3 text-gray-600">-</td>
                    <td className="px-3 py-3 font-semibold text-gray-900">$1.8M</td>
                    <td className="px-3 py-3 font-semibold text-gray-900">1.2x</td>
                  </tr>
                  <tr className="bg-emerald-50">
                    <td className="px-3 py-3 text-emerald-900">Common (Founders/Employees)</td>
                    <td className="px-3 py-3 text-emerald-700">-</td>
                    <td className="px-3 py-3 text-emerald-700">-</td>
                    <td className="px-3 py-3 text-emerald-700">$14.78M</td>
                    <td className="px-3 py-3 font-semibold text-emerald-900">$14.78M</td>
                    <td className="px-3 py-3 font-semibold text-emerald-900">N/A</td>
                  </tr>
                  <tr className="bg-maroon/5">
                    <td className="px-3 py-3 font-bold text-gray-900">Total</td>
                    <td className="px-3 py-3 font-bold text-gray-900">$14.5M</td>
                    <td className="px-3 py-3 font-bold text-gray-900">$0.3M</td>
                    <td className="px-3 py-3 font-bold text-gray-900">$30.97M</td>
                    <td className="px-3 py-3 font-bold text-gray-900">$50.0M</td>
                    <td className="px-3 py-3 font-bold text-gray-900">-</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Key Success Factors</h2>
            <p>
              Several strategic decisions and market factors contributed to this successful exit outcome
              and favorable waterfall distribution for all stakeholders.
            </p>

            <blockquote>
              <p>
                &ldquo;The key to our successful exit was maintaining strong unit economics while
                building sustainable competitive advantages. We focused on customer retention and expansion
                rather than just growth-at-all-costs.&rdquo;
              </p>
              <footer className="text-sm text-gray-500 mt-2">
                &mdash; Sarah Chen, <cite>TechFlow Solutions CEO</cite>
              </footer>
            </blockquote>

            <h3>Strategic Decisions That Drove Value</h3>
            <ul>
              <li><strong>Market Timing:</strong> Entered market during digital transformation wave</li>
              <li><strong>Product-Market Fit:</strong> Achieved strong PMF with SMB segment focus</li>
              <li><strong>Efficient Capital Use:</strong> Extended runway through operational improvements</li>
              <li><strong>Strategic Partnerships:</strong> Built integration ecosystem with major platforms</li>
              <li><strong>Team Building:</strong> Recruited experienced enterprise sales leadership</li>
            </ul>

            <h2>Waterfall Optimization Strategies</h2>
            <p>
              The company&apos;s founders and early employees benefited from several strategic decisions
              made during funding rounds that optimized the eventual waterfall distribution.
            </p>

            <h3>Negotiation Wins That Mattered</h3>
            <div className="not-prose my-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-emerald-50 p-5">
                <h4 className="mb-3 text-sm font-bold text-emerald-700">Founder-Friendly Terms</h4>
                <ul className="space-y-1.5 text-sm text-emerald-900/80">
                  <li>Non-participating preferred in later rounds</li>
                  <li>Capped participation in seed round</li>
                  <li>Reasonable option pool expansions</li>
                  <li>Limited anti-dilution provisions</li>
                </ul>
              </div>
              <div className="rounded-lg bg-maroon/5 p-5">
                <h4 className="mb-3 text-sm font-bold text-maroon">Value Creation Focus</h4>
                <ul className="space-y-1.5 text-sm text-gray-700">
                  <li>Emphasis on operational metrics</li>
                  <li>Customer success and retention focus</li>
                  <li>Efficient go-to-market execution</li>
                  <li>Strong unit economics development</li>
                </ul>
              </div>
            </div>

            <h2>Lessons Learned for Future Exits</h2>

            <h3>For Founders</h3>
            <ul>
              <li><strong>Understand Your Cap Table:</strong> Model different exit scenarios early and often</li>
              <li><strong>Negotiate Thoughtfully:</strong> Consider long-term waterfall impact of term sheet provisions</li>
              <li><strong>Focus on Value Creation:</strong> Prioritize building sustainable competitive advantages</li>
              <li><strong>Plan Exit Strategy:</strong> Consider acquirer perspectives and strategic value</li>
            </ul>

            <h3>For Investors</h3>
            <ul>
              <li><strong>Balanced Term Sheets:</strong> Structure deals that align incentives across all stakeholders</li>
              <li><strong>Value-Add Focus:</strong> Provide operational support beyond just capital</li>
              <li><strong>Exit Preparation:</strong> Help companies prepare for eventual liquidity events</li>
              <li><strong>Market Intelligence:</strong> Leverage network for strategic introduction opportunities</li>
            </ul>

            <h2>Earnout Structure and Performance</h2>
            <p>
              In addition to the $50M upfront payment, the acquisition included a $10M earnout
              based on integration milestones and revenue targets over 24 months.
            </p>

            <div className="not-prose my-8 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-6">
              <h4 className="mb-3 text-base font-bold text-amber-800">Earnout Best Practices Demonstrated</h4>
              <ul className="space-y-2 text-sm text-amber-900/80">
                <li>Objective, measurable milestones tied to acquirer&apos;s strategic goals</li>
                <li>Reasonable timeline with quarterly check-ins</li>
                <li>Founder/key employee retention tied to earnout achievement</li>
                <li>Clear dispute resolution mechanism in acquisition agreement</li>
              </ul>
            </div>

            <h2>Post-Acquisition Integration Success</h2>
            <p>
              The acquisition has been successful for both parties, with TechFlow&apos;s platform
              now serving as the automation backbone for Enterprise Corp&apos;s SMB customer segment.
              The earnout targets are tracking ahead of schedule.
            </p>
          </article>

          {/* ---- CTA ---- */}
          <div className="mt-12 rounded-2xl bg-gray-50 p-8">
            <h3 className="font-heading text-xl font-bold text-gray-900">Planning Your Exit Strategy?</h3>
            <p className="mt-2 text-gray-600">
              Our team helps companies optimize their cap tables and plan successful exits through
              comprehensive waterfall analysis and strategic advisory services.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={company.booking.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 font-semibold text-white transition hover:bg-maroon-dark">
                Waterfall Analysis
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
