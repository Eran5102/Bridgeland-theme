import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Rocket,
  ClipboardList,
  TrendingUp,
  Gavel,
  BarChart3,
  Coins,
  Droplets,
  FileText,
  Scale,
  FileSpreadsheet,
  Presentation,
  FileCheck,
  Table,
  Calculator,
  Phone,
  Calendar,
  ArrowRight,
  Download,
} from 'lucide-react';
import { company } from '@/data/company';

/* -------------------------------------------------------------------------- */
/*  Metadata                                                                   */
/* -------------------------------------------------------------------------- */

export const metadata: Metadata = {
  title: 'Resources & Tools',
  description:
    'Access our comprehensive library of valuation resources, calculators, market insights, and educational materials to support your financial decision-making.',
  openGraph: {
    title: 'Resources & Tools | Bridgeland Advisors',
    description:
      'Free valuation calculators, guides, templates, and downloadable tools from Bridgeland Advisors.',
  },
};

/* -------------------------------------------------------------------------- */
/*  Static data (extracted from page-resources.php)                            */
/* -------------------------------------------------------------------------- */

const calculators = [
  {
    Icon: Rocket,
    title: 'VC Method Calculator',
    description:
      'Calculate pre-money valuation based on target returns and exit multiples.',
    href: '/calculators#vc-method',
  },
  {
    Icon: ClipboardList,
    title: 'Scorecard Valuation',
    description:
      'Compare your startup against market averages across key factors.',
    href: '/calculators#scorecard',
  },
  {
    Icon: TrendingUp,
    title: 'DCF Calculator',
    description:
      'Discounted cash flow analysis for mature companies with predictable cash flows.',
    href: '/calculators#dcf',
  },
];

const guides = [
  {
    Icon: Gavel,
    label: '409A Valuation',
    title: 'Complete Guide to 409A Valuations',
    description:
      'Everything you need to know about IRS-compliant equity valuations for stock option programs, including timing requirements, methodologies, and compliance best practices.',
    color: 'text-maroon',
    bg: 'bg-maroon/10',
    btnClass: 'border-maroon text-maroon hover:bg-maroon/5',
  },
  {
    Icon: BarChart3,
    label: 'Valuation Methods',
    title: 'Startup Valuation Methods Explained',
    description:
      'Compare different valuation approaches including VC Method, Scorecard, DCF, and market multiples to understand when to use each methodology.',
    color: 'text-green-600',
    bg: 'bg-green-100',
    btnClass: 'border-green-600 text-green-600 hover:bg-green-50',
  },
  {
    Icon: Coins,
    label: 'Digital Assets',
    title: 'Crypto and Token Fair Value',
    description:
      'How we test whether a token’s market is really active, place it in the fair value hierarchy, and apply marketability discounts.',
    href: '/digital-asset-valuation',
    cta: 'Learn More',
    color: 'text-sky-600',
    bg: 'bg-sky-100',
    btnClass: 'border-sky-600 text-sky-600 hover:bg-sky-50',
  },
  {
    Icon: Droplets,
    label: 'Exit Planning',
    title: 'Exit Waterfall Analysis Guide',
    description:
      'Understand liquidation preferences, participation rights, and how different exit scenarios affect stakeholder distributions.',
    color: 'text-amber-600',
    bg: 'bg-amber-100',
    btnClass: 'border-amber-600 text-amber-600 hover:bg-amber-50',
  },
  {
    Icon: FileText,
    label: 'Term Sheets',
    title: 'Term Sheet Negotiation Guide',
    description:
      'Key terms, common pitfalls, valuation clauses, board control, and negotiation strategies for venture capital investment deals.',
    color: 'text-red-600',
    bg: 'bg-red-100',
    btnClass: 'border-red-600 text-red-600 hover:bg-red-50',
  },
  {
    Icon: Scale,
    label: 'Compliance',
    title: 'SEC & IRS Compliance Basics',
    description:
      'Essential compliance requirements for startup valuations, 83(b) elections, and financial reporting obligations.',
    color: 'text-gray-600',
    bg: 'bg-gray-100',
    btnClass: 'border-gray-600 text-gray-600 hover:bg-gray-50',
  },
];

const templates = [
  {
    Icon: FileSpreadsheet,
    title: 'Financial Model Template',
    description: '3-statement startup financial model',
    color: 'text-maroon',
    bg: 'bg-maroon/10',
    btnClass: 'bg-maroon text-white hover:bg-maroon-dark',
  },
  {
    Icon: Presentation,
    title: 'Pitch Deck Template',
    description: 'Investor presentation template',
    color: 'text-green-600',
    bg: 'bg-green-100',
    btnClass: 'bg-green-600 text-white hover:bg-green-700',
  },
  {
    Icon: FileCheck,
    title: 'Due Diligence Checklist',
    description: 'Comprehensive document list',
    color: 'text-sky-600',
    bg: 'bg-sky-100',
    btnClass: 'bg-sky-600 text-white hover:bg-sky-700',
  },
  {
    Icon: Table,
    title: 'Cap Table Template',
    description: 'Equity tracking and modeling',
    color: 'text-amber-600',
    bg: 'bg-amber-100',
    btnClass: 'bg-amber-500 text-white hover:bg-amber-600',
  },
];

/* -------------------------------------------------------------------------- */
/*  Page Component                                                             */
/* -------------------------------------------------------------------------- */

export default function ResourcesPage() {
  return (
    <>
      {/* ==================== Hero ==================== */}
      <section
        className="relative py-16 sm:py-20"
        style={{
          background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
        }}
      >
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23800000' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3Ccircle cx='53' cy='53' r='1'/%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-center">
            {/* Left -- text */}
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                Resources & Tools
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
                Access our comprehensive library of valuation resources,
                calculators, market insights, and educational materials to
                support your financial decision-making.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#calculators"
                  className="inline-flex items-center gap-2 bg-maroon text-white px-6 py-3 rounded-lg font-semibold shadow-sm hover:bg-maroon-dark transition-colors duration-200"
                >
                  <Calculator className="w-5 h-5" />
                  Free Calculators
                </a>
                <a
                  href="#guides"
                  className="inline-flex items-center gap-2 border-2 border-maroon text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-maroon/5 transition-colors duration-200"
                >
                  <FileText className="w-5 h-5" />
                  Guides & Articles
                </a>
              </div>
            </div>

            {/* Right -- stats card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-xs">
              <h3 className="text-maroon font-semibold mb-4">Resource Library</h3>
              <div className="space-y-2.5 text-sm">
                {[
                  ['Calculators:', '3 Tools'],
                  ['Articles:', '25+ Guides'],
                  ['Templates:', '10+ Downloads'],
                  ['Updated:', 'Monthly'],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-gray-500">{label}</span>
                    <span className="font-semibold text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== Calculators ==================== */}
      <section id="calculators" className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Interactive Calculators
            </h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Professional-grade financial calculators for instant valuation
              estimates
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {calculators.map(({ Icon, title, description, href }) => (
              <div
                key={title}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-maroon" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-gray-500 mb-5">{description}</p>
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 w-full justify-center bg-maroon text-white rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-maroon-dark transition-colors duration-200"
                >
                  <Calculator className="w-4 h-4" />
                  Use Calculator
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== Guides ==================== */}
      <section id="guides" className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Guides & Articles
            </h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Expert insights and practical guidance for valuation and financial
              planning
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map(
              ({ Icon, label, title, description, color, bg, btnClass, href, cta }) => (
                <div
                  key={title}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`${bg} rounded-lg p-2`}>
                      <Icon className={`w-4 h-4 ${color}`} />
                    </div>
                    <span className={`text-sm font-semibold ${color}`}>
                      {label}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-5 flex-1">
                    {description}
                  </p>
                  <Link
                    href={href ?? '/insights'}
                    className={`inline-flex items-center gap-2 border-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 ${btnClass}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                    {cta ?? 'Read Guide'}
                  </Link>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ==================== Templates ==================== */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Templates & Downloads
            </h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Professional templates and tools to streamline your valuation and
              fundraising process
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {templates.map(
              ({ Icon, title, description, color, bg, btnClass }) => (
                <div
                  key={title}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full ${bg} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm">
                        {title}
                      </h4>
                      <p className="text-xs text-gray-500">{description}</p>
                    </div>
                    <button
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-200 flex-shrink-0 ${btnClass}`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section
        className="py-14 text-white"
        style={{
          background: 'linear-gradient(135deg, #8B0000 0%, #660000 100%)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-3 text-gold">Need Expert Guidance?</h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            While our resources provide valuable insights, nothing replaces
            personalized expert advice. Schedule a consultation to discuss your
            specific needs.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={company.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold shadow-sm hover:bg-gray-100 transition-colors duration-200"
            >
              <Calendar className="w-5 h-5" />
              Schedule Consultation
            </a>
            <a
              href={company.phone.il.href}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors duration-200"
            >
              <Phone className="w-5 h-5" />
              Call {company.phone.il.display}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
