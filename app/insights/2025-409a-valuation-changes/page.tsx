import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, ChevronRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { company } from '@/data/company';

/* --------------------------------------------------------------------------
   Metadata
   -------------------------------------------------------------------------- */
export const metadata: Metadata = {
  title: '2025 409A Valuation Changes: What You Need to Know',
  description:
    'Recent updates to 409A valuation guidelines and methodologies for 2025, including new requirements for tech companies and AI-focused businesses.',
  openGraph: {
    title: '2025 409A Valuation Changes: What You Need to Know | Bridgeland Advisors',
    description:
      'Recent updates to 409A valuation guidelines and methodologies for 2025, including new requirements for tech companies and AI-focused businesses.',
    type: 'article',
    url: 'https://www.bridgeland-advisors.com/insights/2025-409a-valuation-changes',
  },
  alternates: {
    canonical: 'https://www.bridgeland-advisors.com/insights/2025-409a-valuation-changes',
  },
};

/* --------------------------------------------------------------------------
   Article JSON-LD
   -------------------------------------------------------------------------- */
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '2025 409A Valuation Changes: What You Need to Know',
  author: {
    '@type': 'Person',
    name: 'Eran Ben Avi',
  },
  datePublished: '2025-01-08',
  dateModified: '2025-01-08',
  description:
    'Recent updates to 409A valuation guidelines and methodologies for 2025, including new requirements for tech companies and AI-focused businesses.',
  publisher: {
    '@type': 'Organization',
    name: 'Bridgeland Advisors',
    url: 'https://www.bridgeland-advisors.com',
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bridgeland-advisors.com/insights/2025-409a-valuation-changes',
  },
};

/* --------------------------------------------------------------------------
   Related Articles
   -------------------------------------------------------------------------- */
const relatedArticles = [
  {
    slug: '2025-startup-valuation-outlook',
    title: '2025 Startup Valuation Outlook: Key Trends Shaping the Market',
    excerpt:
      'As we enter 2025, startup valuations are being reshaped by AI adoption, regulatory changes, and evolving investor expectations.',
  },
  {
    slug: '2025-sec-updates-private-markets',
    title: '2025 SEC Updates: Impact on Private Markets',
    excerpt:
      'Latest SEC regulatory changes affecting private company valuations, reporting requirements, and compliance obligations.',
  },
];

/* --------------------------------------------------------------------------
   Page Component
   -------------------------------------------------------------------------- */
export default function Article409AValuationChanges() {
  return (
    <>
      <JsonLd schema={articleSchema} />

      {/* ---- Hero ---- */}
      <section className="relative bg-gradient-to-br from-maroon to-maroon-dark py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white font-medium truncate">2025 409A Valuation Changes</li>
            </ol>
          </nav>

          <div className="text-center text-white">
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-gray-900">
                New
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                409A
              </span>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-gold md:text-4xl lg:text-5xl">
              2025 409A Valuation Changes: What You Need to Know
            </h1>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-white/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <User className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white">Eran Ben-Avi</p>
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      January 8, 2025
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      9 min read
                    </span>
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
              Recent updates to 409A valuation guidelines and methodologies for 2025 bring significant
              changes for tech companies and AI-focused businesses. Understanding these changes is crucial
              for maintaining compliance and accurate equity valuations.
            </p>

            <h2>Key Regulatory Updates</h2>
            <p>
              The IRS and SEC have introduced several important updates to Section 409A valuation requirements
              for 2025, reflecting the evolving landscape of private company valuations and the need for
              enhanced transparency in equity compensation.
            </p>

            <div className="not-prose my-8 rounded-xl bg-maroon p-6 text-white">
              <h3 className="mb-3 text-lg font-bold text-white">Major Changes for 2025:</h3>
              <ul className="space-y-2 text-white/90">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                  <span><strong className="text-white">Enhanced Documentation Requirements:</strong> More detailed valuation reports and methodology explanations</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                  <span><strong className="text-white">AI/Tech Company Specific Guidelines:</strong> New provisions for valuing AI and technology businesses</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                  <span><strong className="text-white">Increased Audit Scrutiny:</strong> Enhanced review processes for companies over $10M valuation</span>
                </li>
              </ul>
            </div>

            <h2>Documentation Requirements</h2>
            <p>
              The new regulations require significantly more detailed documentation of valuation methodologies,
              assumptions, and market data sources. This impacts both the preparation time and cost of 409A valuations.
            </p>

            <h3>Required Documentation Elements</h3>
            <ul>
              <li><strong>Market Comparables Analysis:</strong> Detailed explanation of comparable company selection and adjustments</li>
              <li><strong>Discount Rate Justification:</strong> Comprehensive support for cost of capital assumptions</li>
              <li><strong>Liquidity Discount Analysis:</strong> Expanded analysis of marketability discounts</li>
              <li><strong>Control Premium Assessment:</strong> Documentation of control vs. minority interest considerations</li>
            </ul>

            <h2>AI and Technology Company Considerations</h2>
            <p>
              For the first time, the updated guidelines specifically address valuation considerations
              for AI-enabled businesses and technology companies with significant intangible assets.
            </p>

            <div className="not-prose my-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-5">
                <h4 className="mb-3 text-sm font-bold text-emerald-600">AI-Specific Factors</h4>
                <ul className="space-y-1.5 text-sm text-gray-600">
                  <li>Data asset valuation methodologies</li>
                  <li>Algorithm and model value assessment</li>
                  <li>AI development cost capitalization</li>
                  <li>Technology obsolescence considerations</li>
                </ul>
              </div>
              <div className="rounded-lg border border-gray-200 p-5">
                <h4 className="mb-3 text-sm font-bold text-sky-600">Risk Assessment Requirements</h4>
                <ul className="space-y-1.5 text-sm text-gray-600">
                  <li>Technology disruption risk analysis</li>
                  <li>Regulatory compliance risk factors</li>
                  <li>Data privacy and security considerations</li>
                  <li>Competitive landscape assessment</li>
                </ul>
              </div>
            </div>

            <h2>Enhanced Audit and Review Processes</h2>
            <p>
              The IRS has implemented more rigorous review processes for companies with valuations exceeding
              $10 million, with particular focus on technology and AI companies.
            </p>

            <div className="not-prose my-8 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-6">
              <h4 className="mb-3 text-base font-bold text-amber-800">Audit Focus Areas</h4>
              <ul className="space-y-2 text-sm text-amber-900/80">
                <li>Consistency in valuation methodologies across reporting periods</li>
                <li>Reasonableness of discount rates and risk adjustments</li>
                <li>Proper treatment of intangible assets and IP</li>
                <li>Adequate support for comparable company analyses</li>
              </ul>
            </div>

            <h2>Compliance Best Practices for 2025</h2>

            <h3>For Startups and Growth Companies</h3>
            <ul>
              <li>Begin valuation preparation earlier to accommodate enhanced documentation requirements</li>
              <li>Maintain detailed records of business model changes and strategic developments</li>
              <li>Consider more frequent valuations if experiencing rapid growth</li>
              <li>Ensure valuation professionals have experience with technology and AI businesses</li>
            </ul>

            <h3>For Valuation Professionals</h3>
            <ul>
              <li>Develop expertise in AI and technology company valuation methodologies</li>
              <li>Enhance documentation standards to meet new requirements</li>
              <li>Stay current with market data sources and comparable company databases</li>
              <li>Implement quality control processes for complex valuations</li>
            </ul>

            <h2>Implementation Timeline</h2>
            <p>
              The new guidelines take effect for valuations dated January 1, 2025, and later.
              Companies with existing 409A valuations should review their compliance status
              and plan for the transition to new requirements.
            </p>
          </article>

          {/* ---- CTA ---- */}
          <div className="mt-12 rounded-2xl bg-gray-50 p-8">
            <h3 className="font-heading text-xl font-bold text-gray-900">
              Need Help with 2025 409A Compliance?
            </h3>
            <p className="mt-2 text-gray-600">
              Our team stays current with all 409A regulatory changes and specializes in technology
              and AI company valuations. We ensure full compliance with the latest requirements.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={company.booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 font-semibold text-white transition hover:bg-maroon-dark"
              >
                Schedule Consultation
              </a>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:border-maroon hover:text-maroon"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Insights
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Related Articles ---- */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-gray-900">
            Related Articles
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {relatedArticles.map((a) => (
              <Link
                key={a.slug}
                href={`/insights/${a.slug}`}
                className="group rounded-xl bg-white p-5 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <h3 className="font-heading text-base font-bold text-gray-900 group-hover:text-maroon transition-colors">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                  {a.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
