import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, ChevronRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { company } from '@/data/company';

/* --------------------------------------------------------------------------
   Metadata
   -------------------------------------------------------------------------- */
export const metadata: Metadata = {
  title: '2025 SEC Updates: Impact on Private Markets',
  description:
    'Latest SEC regulatory changes affecting private company valuations, reporting requirements, and compliance obligations for startups and investors.',
  openGraph: {
    title: '2025 SEC Updates: Impact on Private Markets | Bridgeland Advisors',
    description:
      'Latest SEC regulatory changes affecting private company valuations, reporting requirements, and compliance obligations for startups and investors.',
    type: 'article',
    url: 'https://www.bridgeland-advisors.com/insights/2025-sec-updates-private-markets',
  },
  alternates: {
    canonical: 'https://www.bridgeland-advisors.com/insights/2025-sec-updates-private-markets',
  },
};

/* --------------------------------------------------------------------------
   Article JSON-LD
   -------------------------------------------------------------------------- */
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '2025 SEC Updates: Impact on Private Markets',
  author: {
    '@type': 'Person',
    name: 'Eran Ben Avi',
  },
  datePublished: '2024-12-28',
  dateModified: '2024-12-28',
  description:
    'Latest SEC regulatory changes affecting private company valuations, reporting requirements, and compliance obligations for startups and investors.',
  publisher: {
    '@type': 'Organization',
    name: 'Bridgeland Advisors',
    url: 'https://www.bridgeland-advisors.com',
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bridgeland-advisors.com/insights/2025-sec-updates-private-markets',
  },
};

/* --------------------------------------------------------------------------
   Related Articles
   -------------------------------------------------------------------------- */
const relatedArticles = [
  {
    slug: '2025-409a-valuation-changes',
    title: '2025 409A Valuation Changes: What You Need to Know',
    excerpt:
      'Recent updates to 409A valuation guidelines and methodologies for 2025...',
  },
  {
    slug: '2025-startup-valuation-outlook',
    title: '2025 Startup Valuation Outlook: Key Trends Shaping the Market',
    excerpt:
      'As we enter 2025, startup valuations are being reshaped by AI adoption, regulatory changes...',
  },
];

/* --------------------------------------------------------------------------
   Page Component
   -------------------------------------------------------------------------- */
export default function ArticleSECUpdates() {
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
              <li className="text-white font-medium truncate">2025 SEC Updates</li>
            </ol>
          </nav>

          <div className="text-center text-white">
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-gray-900">New</span>
              <span className="rounded-full bg-amber-400/30 px-3 py-1 text-xs font-semibold text-white">Regulations</span>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-gold md:text-4xl lg:text-5xl">
              2025 SEC Updates: Impact on Private Markets
            </h1>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-white/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <User className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white">Eran Ben-Avi</p>
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />December 28, 2024</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />10 min read</span>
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
              Latest SEC regulatory changes affecting private company valuations, reporting requirements,
              and compliance obligations for startups and investors. Understanding these updates is crucial
              for maintaining compliance in the evolving regulatory landscape.
            </p>

            <h2>Overview of 2025 SEC Changes</h2>
            <p>
              The Securities and Exchange Commission has implemented significant regulatory updates for 2025,
              responding to the growth of private markets, increased retail investor participation, and
              the need for enhanced transparency in private company valuations.
            </p>

            <div className="not-prose my-8 rounded-xl border-l-4 border-red-500 bg-red-50 p-6">
              <h4 className="mb-3 text-base font-bold text-red-800">Critical Changes Effective January 1, 2025</h4>
              <ul className="space-y-2 text-sm text-red-900/80">
                <li><strong>Enhanced Fair Value Reporting:</strong> New standards for private equity and venture fund valuations</li>
                <li><strong>Increased Disclosure Requirements:</strong> Additional reporting for companies over $5M in assets</li>
                <li><strong>Stricter Audit Requirements:</strong> Enhanced scrutiny for private placement offerings</li>
                <li><strong>Expanded Accredited Investor Verification:</strong> New documentation and verification processes</li>
              </ul>
            </div>

            <h2>Fair Value Measurement Updates</h2>
            <p>
              The most significant change affects how private funds and their portfolio companies must
              determine and report fair values, particularly for illiquid investments and private securities.
            </p>

            <h3>New Fair Value Framework Requirements</h3>
            <ul>
              <li><strong>Quarterly Valuation Updates:</strong> More frequent valuation assessments for actively managed portfolios</li>
              <li><strong>Market Data Integration:</strong> Mandatory use of available market data and comparable transactions</li>
              <li><strong>Independent Validation:</strong> Third-party validation required for significant positions</li>
              <li><strong>Methodology Documentation:</strong> Detailed documentation of valuation approaches and assumptions</li>
            </ul>

            <h3>Impact on Private Company Valuations</h3>
            <div className="not-prose my-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-5">
                <h4 className="mb-3 text-sm font-bold text-maroon">For Portfolio Companies</h4>
                <ul className="space-y-1.5 text-sm text-gray-600">
                  <li>More frequent 409A valuations may be required</li>
                  <li>Enhanced documentation of valuation support</li>
                  <li>Greater scrutiny of discount rates and assumptions</li>
                  <li>Increased coordination with fund investors</li>
                </ul>
              </div>
              <div className="rounded-lg border border-gray-200 p-5">
                <h4 className="mb-3 text-sm font-bold text-emerald-600">For Fund Managers</h4>
                <ul className="space-y-1.5 text-sm text-gray-600">
                  <li>Standardized valuation committee processes</li>
                  <li>Enhanced audit trail requirements</li>
                  <li>Quarterly reporting to limited partners</li>
                  <li>Independent valuation specialist involvement</li>
                </ul>
              </div>
            </div>

            <h2>Enhanced Disclosure Requirements</h2>
            <p>
              Private companies with total assets exceeding $5 million now face expanded disclosure
              requirements, particularly those raising capital through private placements.
            </p>

            <blockquote>
              <p>
                &ldquo;The new disclosure requirements aim to provide investors with more comprehensive
                information about private company risks, financial performance, and governance structures,
                bringing private market transparency closer to public market standards.&rdquo;
              </p>
              <footer className="text-sm text-gray-500 mt-2">
                &mdash; SEC Commissioner Statement, <cite>2025 Regulatory Updates</cite>
              </footer>
            </blockquote>

            <h3>New Disclosure Categories</h3>
            <div className="not-prose my-8 overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Category</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Requirement</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Frequency</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Applies To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-3 text-gray-900">Financial Performance</td>
                    <td className="px-4 py-3 text-gray-600">Audited financials + management discussion</td>
                    <td className="px-4 py-3 text-gray-600">Annual</td>
                    <td className="px-4 py-3 text-gray-600">Assets &gt; $10M</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-900">Risk Factors</td>
                    <td className="px-4 py-3 text-gray-600">Comprehensive risk disclosure</td>
                    <td className="px-4 py-3 text-gray-600">Per offering</td>
                    <td className="px-4 py-3 text-gray-600">All fundraising</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-900">Use of Proceeds</td>
                    <td className="px-4 py-3 text-gray-600">Detailed allocation and tracking</td>
                    <td className="px-4 py-3 text-gray-600">Quarterly</td>
                    <td className="px-4 py-3 text-gray-600">Raises &gt; $1M</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-900">Governance</td>
                    <td className="px-4 py-3 text-gray-600">Board composition and conflicts</td>
                    <td className="px-4 py-3 text-gray-600">Annual</td>
                    <td className="px-4 py-3 text-gray-600">Assets &gt; $5M</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Accredited Investor Verification Changes</h2>
            <p>
              The SEC has tightened the verification requirements for accredited investor status,
              particularly affecting crowdfunding platforms and private placement offerings.
            </p>

            <h3>New Verification Standards</h3>
            <ul>
              <li><strong>Enhanced Documentation:</strong> Additional forms of income and net worth verification</li>
              <li><strong>Professional Certification:</strong> Increased use of CPAs and attorneys for verification</li>
              <li><strong>Ongoing Monitoring:</strong> Periodic re-verification for ongoing investment relationships</li>
              <li><strong>Digital Verification:</strong> Approved third-party verification services</li>
            </ul>

            <h2>Impact on Different Stakeholders</h2>

            <h3>Startup Companies</h3>
            <div className="not-prose my-8 rounded-xl border-l-4 border-sky-400 bg-sky-50 p-6">
              <h4 className="mb-3 text-base font-bold text-sky-800">Key Compliance Actions Required:</h4>
              <ul className="space-y-2 text-sm text-sky-900/80">
                <li>Review and update offering documents and disclosures</li>
                <li>Enhance financial reporting and accounting procedures</li>
                <li>Implement proper accredited investor verification processes</li>
                <li>Consider impact on fundraising timelines and costs</li>
              </ul>
            </div>

            <h3>Investment Funds</h3>
            <ul>
              <li><strong>Valuation Committees:</strong> Establish formal processes with independent oversight</li>
              <li><strong>Reporting Systems:</strong> Upgrade systems for quarterly fair value reporting</li>
              <li><strong>Audit Preparation:</strong> Enhanced documentation for regulatory examinations</li>
              <li><strong>LP Communications:</strong> More frequent and detailed investor updates</li>
            </ul>

            <h3>Legal and Compliance Teams</h3>
            <ul>
              <li><strong>Policy Updates:</strong> Revise compliance policies and procedures</li>
              <li><strong>Training Programs:</strong> Educate teams on new requirements</li>
              <li><strong>Technology Investments:</strong> Implement systems for enhanced reporting</li>
              <li><strong>External Relationships:</strong> Coordinate with auditors and valuation specialists</li>
            </ul>

            <h2>Compliance Timeline and Implementation</h2>
            <p>
              The SEC has provided a phased implementation schedule to help market participants
              adapt to the new requirements without disrupting ongoing operations.
            </p>

            <div className="not-prose my-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-amber-50 p-5">
                <h4 className="mb-2 text-sm font-bold text-amber-800">Q1 2025</h4>
                <ul className="space-y-1.5 text-sm text-amber-900/80">
                  <li>Enhanced disclosure requirements effective</li>
                  <li>New accredited investor verification</li>
                  <li>Fair value framework implementation</li>
                </ul>
              </div>
              <div className="rounded-lg bg-sky-50 p-5">
                <h4 className="mb-2 text-sm font-bold text-sky-800">Q2 2025</h4>
                <ul className="space-y-1.5 text-sm text-sky-900/80">
                  <li>First quarterly reports under new standards</li>
                  <li>Enhanced audit requirements begin</li>
                  <li>Valuation committee processes active</li>
                </ul>
              </div>
              <div className="rounded-lg bg-emerald-50 p-5">
                <h4 className="mb-2 text-sm font-bold text-emerald-800">Q3-Q4 2025</h4>
                <ul className="space-y-1.5 text-sm text-emerald-900/80">
                  <li>Full compliance expectations</li>
                  <li>Enhanced examination focus</li>
                  <li>Industry best practices established</li>
                </ul>
              </div>
            </div>

            <h2>Best Practices for Compliance</h2>

            <h3>Immediate Action Items</h3>
            <ul>
              <li><strong>Conduct Compliance Gap Analysis:</strong> Assess current practices against new requirements</li>
              <li><strong>Update Documentation:</strong> Revise offering documents, policies, and procedures</li>
              <li><strong>Enhance Systems:</strong> Implement technology solutions for new reporting requirements</li>
              <li><strong>Professional Development:</strong> Train staff on new regulatory requirements</li>
            </ul>

            <h3>Ongoing Compliance Management</h3>
            <ul>
              <li>Regular monitoring of regulatory updates and guidance</li>
              <li>Quarterly review of compliance procedures and effectiveness</li>
              <li>Coordination with external advisors and service providers</li>
              <li>Documentation of compliance efforts for regulatory examination</li>
            </ul>

            <h2>Cost and Resource Implications</h2>
            <p>
              The new regulations will increase compliance costs for most private market participants,
              but proper planning and implementation can minimize the burden while ensuring full compliance.
            </p>

            <div className="not-prose my-8 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-6">
              <h4 className="mb-3 text-base font-bold text-amber-800">Estimated Cost Increases</h4>
              <ul className="space-y-2 text-sm text-amber-900/80">
                <li><strong>Small Funds (&lt; $50M AUM):</strong> 15-25% increase in compliance costs</li>
                <li><strong>Mid-Size Funds ($50M-$500M):</strong> 10-20% increase in compliance costs</li>
                <li><strong>Large Funds (&gt; $500M):</strong> 5-15% increase in compliance costs</li>
                <li><strong>Portfolio Companies:</strong> Additional $25K-$100K annually depending on size</li>
              </ul>
            </div>

            <h2>Looking Ahead: Future Regulatory Trends</h2>
            <p>
              The 2025 updates represent part of a broader trend toward increased regulation and
              transparency in private markets. Market participants should prepare for continued
              regulatory evolution in the coming years.
            </p>
          </article>

          {/* ---- CTA ---- */}
          <div className="mt-12 rounded-2xl bg-gray-50 p-8">
            <h3 className="font-heading text-xl font-bold text-gray-900">Need Help with SEC Compliance?</h3>
            <p className="mt-2 text-gray-600">
              Our team provides comprehensive regulatory compliance support, including valuation
              services that meet the new SEC requirements and disclosure preparation assistance.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={company.booking.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 font-semibold text-white transition hover:bg-maroon-dark">
                Compliance Consultation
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
