import type { Metadata } from 'next';
import {
  Handshake,
  TrendingUp,
  FileText,
  Rocket,
  ArrowLeftRight,
  Scale,
  ClipboardList,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Calculator,
  Factory,
  FileDown,
  Table,
  Award,
  BadgeCheck,
  Phone,
  Mail,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: 'Company Valuation Services',
    description:
      'Comprehensive business valuations for M&A, investment, and strategic planning. Professional-grade reports using AICPA and IPEV guidelines with 15+ years of expertise.',
  };
}

/* -------------------------------------------------------------------------- */

const heroFacts = [
  { label: 'Turnaround Time:', value: '2-4 weeks' },
  { label: 'Pricing Range:', value: '$5,000 - $15,000' },
  { label: 'Methodologies:', value: '3 Approaches' },
  { label: 'Standards:', value: 'AICPA / IPEV' },
  { label: 'Experience:', value: '15+ Years' },
];

const overviewCards = [
  {
    icon: Handshake,
    title: 'M&A Transactions',
    description:
      'Accurate valuations for mergers, acquisitions, and strategic transactions with comprehensive due diligence support.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Analysis',
    description:
      'Strategic investment valuations for venture capital, private equity, and institutional investment decisions.',
  },
  {
    icon: FileText,
    title: 'Financial Reporting',
    description:
      'GAAP-compliant valuations for financial reporting, impairment testing, and accounting standards compliance.',
  },
];

const useCases = [
  {
    icon: Rocket,
    iconColor: 'text-green-600 bg-green-100',
    title: 'Fundraising & Investment',
    description:
      'Establish fair valuation for Series A, B, C+ rounds. Support investor negotiations with defensible valuation analysis.',
    features: [
      'Pre-money valuation analysis',
      'Investor presentation support',
      'Negotiation strategy',
    ],
  },
  {
    icon: ArrowLeftRight,
    iconColor: 'text-blue-600 bg-blue-100',
    title: 'M&A Transactions',
    description:
      'Buy-side and sell-side valuations for strategic acquisitions, mergers, and divestiture transactions.',
    features: [
      'Strategic vs. financial buyer analysis',
      'Synergy value assessment',
      'Deal structure optimization',
    ],
  },
  {
    icon: Scale,
    iconColor: 'text-amber-600 bg-amber-100',
    title: 'Legal & Disputes',
    description:
      'Expert witness testimony, litigation support, and dispute resolution with court-admissible valuation reports.',
    features: ['Expert witness testimony', 'Damage calculations', 'Divorce proceedings'],
  },
  {
    icon: ClipboardList,
    iconColor: 'text-maroon bg-maroon/10',
    title: 'Strategic Planning',
    description:
      'Internal strategic decisions, performance benchmarking, and long-term planning initiatives.',
    features: [
      'Performance benchmarking',
      'Strategic alternatives analysis',
      'Value creation strategies',
    ],
  },
];

const methodologies = [
  {
    icon: BarChart3,
    title: 'Market Approach',
    description:
      'Comparative analysis using public company multiples and recent transaction data.',
    items: [
      'Public company comparables',
      'Private transaction analysis',
      'Industry multiple benchmarks',
      'Liquidity adjustments',
    ],
  },
  {
    icon: Calculator,
    title: 'Income Approach',
    description:
      'Discounted cash flow modeling based on financial projections and risk assessment.',
    items: [
      'DCF modeling',
      'WACC calculation',
      'Terminal value analysis',
      'Sensitivity analysis',
    ],
  },
  {
    icon: Factory,
    title: 'Asset Approach',
    description:
      'Asset-based valuation considering tangible and intangible asset values.',
    items: [
      'Net asset value',
      'Intangible asset analysis',
      'Replacement cost method',
      'Liquidation value',
    ],
  },
];

const pricingTiers = [
  {
    name: 'Standard Valuation',
    price: '$5,000',
    priceEnd: '- $8,000',
    popular: false,
    features: [
      'Single entity valuation',
      'Standard complexity',
      '2-3 week delivery',
      'Executive summary',
      'Basic support',
    ],
  },
  {
    name: 'Comprehensive',
    price: '$8,000',
    priceEnd: '- $12,000',
    popular: true,
    features: [
      'Complex structures',
      'Multiple methodologies',
      '3-4 week delivery',
      'Detailed report',
      'Transaction support',
    ],
  },
  {
    name: 'Enterprise',
    price: '$12,000',
    priceEnd: '- $15,000+',
    popular: false,
    features: [
      'Multiple entities',
      'Expert witness support',
      'Custom timeline',
      'Presentation support',
      'Ongoing consultation',
    ],
  },
];

/* -------------------------------------------------------------------------- */

export default function CompanyValuationPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="py-16 sm:py-20"
        style={{
          background: 'linear-gradient(135deg, #800000 0%, #600000 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            <div className="lg:col-span-2 text-white">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-white text-maroon text-sm font-semibold px-3 py-1 rounded-full">
                  M&A Ready
                </span>
                <span className="bg-amber-400 text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                  Investment Grade
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">Company Valuation Services</h1>
              <p className="text-lg text-white/80 mb-6">
                Comprehensive business valuations for M&A, investment, and strategic planning.
                Professional-grade reports using AICPA and IPEV guidelines with 15+ years of
                expertise.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  <Calculator className="w-5 h-5" />
                  Get Pricing
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Speak with Expert
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-5">
              <h5 className="text-maroon font-bold mb-3">Company Valuation Overview</h5>
              <div className="space-y-2">
                {heroFacts.map((fact) => (
                  <div key={fact.label} className="flex justify-between text-sm">
                    <span className="text-gray-600">{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Professional Business Valuation
            </h2>
            <p className="text-lg text-gray-600">
              Independent, defensible business valuations for strategic decisions, transactions, and
              financial reporting using industry-standard methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {overviewCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
              >
                <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                  <card.icon className="w-6 h-6 text-maroon" />
                </div>
                <h5 className="text-lg font-bold mb-2">{card.title}</h5>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              When You Need Company Valuation
            </h2>
            <p className="text-lg text-gray-600">
              Common scenarios requiring professional business valuation services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((uc) => (
              <div
                key={uc.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${uc.iconColor}`}
                  >
                    <uc.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">{uc.title}</h5>
                    <p className="text-gray-600 text-sm mb-3">{uc.description}</p>
                    <ul className="space-y-1">
                      {uc.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Three-Approach Valuation Methodology
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive analysis using industry-standard approaches for maximum accuracy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {methodologies.map((m) => (
              <div
                key={m.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
              >
                <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                  <m.icon className="w-6 h-6 text-maroon" />
                </div>
                <h5 className="text-lg font-bold mb-2">{m.title}</h5>
                <p className="text-gray-600 text-sm mb-3">{m.description}</p>
                <ul className="space-y-1 text-left">
                  {m.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <ArrowRight className="w-4 h-4 text-maroon flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Transparent Pricing Structure
            </h2>
            <p className="text-lg text-gray-600">
              Fair pricing based on company complexity, transaction size, and scope requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`bg-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border ${
                  tier.popular ? 'border-maroon ring-2 ring-maroon' : 'border-gray-200'
                }`}
              >
                {tier.popular && (
                  <div className="bg-maroon text-white text-center py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold mb-3">{tier.name}</h4>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-maroon">{tier.price}</span>
                    <span className="text-gray-500"> {tier.priceEnd}</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={company.booking.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-maroon text-white py-2.5 rounded-lg font-semibold hover:bg-maroon-dark transition-colors text-center"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-500 text-sm mt-6">
            Pricing varies based on company size, complexity, and urgency requirements
          </p>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">What You&apos;ll Receive</h2>
            <p className="text-lg text-gray-600">
              Comprehensive valuation package with professional documentation and ongoing support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                <FileDown className="w-5 h-5 text-red-600" />
                Professional Valuation Report
              </h5>
              <ul className="space-y-2">
                {[
                  'Executive summary with key findings',
                  'Detailed methodology explanation',
                  'Market and industry analysis',
                  'Financial projections and assumptions',
                  'Comprehensive appendices',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Table className="w-5 h-5 text-green-600" />
                Financial Models & Analysis
              </h5>
              <ul className="space-y-2">
                {[
                  'DCF model with scenarios',
                  'Comparable company analysis',
                  'Sensitivity analysis tables',
                  'Supporting calculations',
                  'Data sources and references',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="py-16 sm:py-20"
        style={{
          background: 'linear-gradient(135deg, #800000 0%, #600000 100%)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gold">
            Ready for Professional Valuation?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Get started with a free consultation to discuss your valuation needs and timeline.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <a
              href={company.phone.il.href}
              className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call {company.phone.il.display}
            </a>
            <a
              href={`mailto:${company.email.primary}?subject=Company Valuation Inquiry`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Eran
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <Award className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">15+ Years Experience</div>
            </div>
            <div className="text-center">
              <BadgeCheck className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">AICPA Standards</div>
            </div>
            <div className="text-center">
              <Handshake className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">Transaction Support</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
