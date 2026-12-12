import type { Metadata } from 'next';
import {
  Activity,
  Scale,
  Percent,
  Search,
  FileCheck,
  Pickaxe,
  ShieldCheck,
  Coins,
  Landmark,
  Wallet,
  Receipt,
  Gavel,
  Briefcase,
  CheckCircle,
  ArrowRight,
  Calendar,
  Phone,
  Mail,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: 'Digital Asset & Crypto Valuation',
    description:
      'Fair value for tokens and coins that standard pricing feeds cannot support: thinly traded tokens, tokens with no market yet, and large or restricted positions. On-chain evidence, ASC 820 and IFRS 13.',
  };
}

/* -------------------------------------------------------------------------- */

const heroFacts = [
  { label: 'Standards:', value: 'ASC 820 · IFRS 13 · IVS' },
  { label: 'Fair Value Level:', value: 'Level 1, 2 or 3' },
  { label: 'Market Evidence:', value: 'On-chain forensics' },
  { label: 'Marketability:', value: 'Four option models' },
  { label: 'Pricing:', value: 'Custom quote' },
];

const overviewCards = [
  {
    icon: Activity,
    title: 'Is the Market Really Active?',
    description:
      'We test whether a token’s market is active with on-chain evidence, not judgment alone: how much volume is organic, how deep the order books are, and what a real sale would cost.',
  },
  {
    icon: Scale,
    title: 'A Fair Value Level Auditors Can Test',
    description:
      'We place each asset at Level 1, 2 or 3 of the fair value hierarchy and set out the written rationale, so your auditor or tax authority can follow and test every step.',
  },
  {
    icon: Percent,
    title: 'Marketability Discounts That Hold Up',
    description:
      'Large, locked or thinly traded positions need a discount for lack of marketability. We run four option models and explain the choice for very high volatility assets.',
  },
];

const services = [
  {
    icon: Search,
    iconColor: 'text-maroon bg-maroon/10',
    title: 'Active and Principal Market Assessment',
    description:
      'Evidence-based assessment under ASC 820 and IFRS 13 of whether a token trades in an active market, and which market is its principal market.',
    features: [
      'Wash-trading forensics on on-chain trades',
      'Volume to order-book depth analysis',
      'Slippage measured from actual trades',
      'Exchange accessibility review',
    ],
  },
  {
    icon: Scale,
    iconColor: 'text-blue-600 bg-blue-100',
    title: 'Fair Value Hierarchy Classification',
    description:
      'Level 1, 2 or 3 classification with a written rationale built for review by auditors and tax authorities.',
    features: [
      'Written rationale for each level',
      'Principal market and access analysis',
      'Clear separation of market evidence from holding size',
      'Support for ASU 2023-08 fair value reporting',
    ],
  },
  {
    icon: Percent,
    iconColor: 'text-green-600 bg-green-100',
    title: 'Discounts for Lack of Marketability',
    description:
      'Marketability discounts for large, restricted or thinly traded positions, built on option-pricing models.',
    features: [
      'Chaffe, Finnerty, Ghaidarov and Longstaff models',
      'Model choice explained for very high volatility',
      'Selling period based on verified trading volume',
      'Sensitivity analysis on key inputs',
    ],
  },
  {
    icon: Pickaxe,
    iconColor: 'text-amber-600 bg-amber-100',
    title: 'Value at Receipt',
    description:
      'Value on each receipt date for mining rewards, staking rewards and airdrops, including for new networks with no market yet.',
    features: [
      'Cost of production approach where no market exists',
      'Later market prices used as a calibration check',
      'Rewards reconciled to the block explorer',
      'Reports prepared for tax filing',
    ],
  },
  {
    icon: ShieldCheck,
    iconColor: 'text-purple-600 bg-purple-100',
    title: 'Audit Support',
    description:
      'Independent analysis for audit firms testing management’s fair value of digital assets held on the balance sheet.',
    features: [
      'Review of management’s fair value estimate',
      'Active market and hierarchy testing',
      'Recomputation in a second, independent model',
      'Every input tied to a source',
    ],
  },
  {
    icon: Coins,
    iconColor: 'text-teal-600 bg-teal-100',
    title: 'Token Grants and Token Warrants',
    description:
      'Grant-date value for tokens issued to employees and advisors, and value for token warrants issued alongside equity rounds.',
    features: [
      'Grant-date fair value for token awards',
      'Token warrants and side letters',
      'Treasury token reporting',
      'Works alongside your 409A valuation',
    ],
  },
];

const clients = [
  {
    icon: Coins,
    title: 'Token Issuers and Foundations',
    items: ['Employee and advisor token grants', 'Token warrants in equity rounds', 'Treasury reporting'],
  },
  {
    icon: Landmark,
    title: 'Companies Holding Tokens and Their Auditors',
    items: ['Quarterly fair value under ASU 2023-08', 'Thinly traded or locked holdings', 'Independent audit support'],
  },
  {
    icon: Wallet,
    title: 'Venture and Crypto Funds',
    items: ['Quarterly NAV marks', 'Locked and thinly traded tokens', 'Token warrants and SAFTs'],
  },
  {
    icon: Receipt,
    title: 'Tax Reporting',
    items: ['Mining and staking rewards', 'Airdrops and early receipts', 'Networks with no market yet'],
  },
  {
    icon: Briefcase,
    title: 'Gift and Estate',
    items: ['Value at a past date', 'Gifts of tokens', 'Estate and inheritance reporting'],
  },
  {
    icon: Gavel,
    title: 'Disputes and Transactions',
    items: ['Litigation and arbitration', 'Divorce and partnership disputes', 'M&A involving digital assets'],
  },
];

const processSteps = [
  { title: 'Intake', description: 'Asset, chain, holder, quantity, purpose, standard, measurement dates and any lockups.' },
  { title: 'Data Collection', description: 'Price, volume, supply and depth data, plus on-chain trade records.' },
  { title: 'Active Market Test', description: 'On-chain forensics, depth, slippage and exchange access at each date.' },
  { title: 'Fair Value Level', description: 'Level 1, 2 or 3, with the written rationale behind it.' },
  { title: 'Valuation Approach', description: 'Adjusted market, cost of production or income approach, as the evidence supports.' },
  { title: 'Marketability Discount', description: 'Four option models, with the selling period based on verified volume.' },
  { title: 'Sensitivity and Review', description: 'Sensitivity grids and a recomputation in a second model.' },
  { title: 'Report', description: 'Draft for your questions, then a final report ready for your auditor or tax authority.' },
];

const standards = ['ASC 820', 'ASU 2023-08', 'IFRS 13', 'IVS 102 and 103'];

/* -------------------------------------------------------------------------- */

export default function DigitalAssetValuationPage() {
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
                  ASC 820 · IFRS 13
                </span>
                <span className="bg-amber-400 text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                  On-Chain Evidence
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">
                Digital Asset &amp; Crypto Valuation
              </h1>
              <p className="text-lg text-white/80 mb-6">
                We value tokens and coins that standard pricing feeds can&apos;t support: thinly
                traded tokens, tokens with no market yet, and large or restricted positions.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={company.booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-amber-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-amber-300 transition-colors"
                >
                  <Calendar className="w-5 h-5" />
                  Book a free 30-minute call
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
              <h5 className="text-maroon font-bold mb-3">Digital Asset Valuation Overview</h5>
              <div className="space-y-2">
                {heroFacts.map((fact) => (
                  <div key={fact.label} className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-600">{fact.label}</span>
                    <strong className="text-right">{fact.value}</strong>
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
              Fair Value for Assets That Price Feeds Can&apos;t Support
            </h2>
            <p className="text-lg text-gray-600">
              A screen price is not always fair value. When volume is thin, inflated or missing,
              we build the value from evidence that stands up to audit and tax review.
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

      {/* Services */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">What We Deliver</h2>
            <p className="text-lg text-gray-600">
              From the active market question to a final report your auditor can test
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => (
              <div
                key={svc.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${svc.iconColor}`}
                  >
                    <svc.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">{svc.title}</h5>
                    <p className="text-gray-600 text-sm mb-3">{svc.description}</p>
                    <ul className="space-y-1">
                      {svc.features.map((f) => (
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

      {/* Who We Work With */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Who We Work With</h2>
            <p className="text-lg text-gray-600">
              Valuations for reporting, audit, tax and legal purposes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client) => (
              <div
                key={client.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 p-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                  <client.icon className="w-6 h-6 text-maroon" />
                </div>
                <h5 className="text-lg font-bold mb-3">{client.title}</h5>
                <ul className="space-y-1 text-left">
                  {client.items.map((item) => (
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

      {/* Process */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Our Valuation Process</h2>
            <p className="text-lg text-gray-600">
              A documented workflow, so every conclusion traces back to its source
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="text-center group">
                <div className="w-12 h-12 rounded-full bg-maroon text-white text-lg font-bold flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  {idx + 1}
                </div>
                <h6 className="font-bold mb-1">{step.title}</h6>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-6">Standards We Work Under</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {standards.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-2 bg-maroon/10 text-maroon font-semibold px-4 py-2 rounded-full text-sm"
              >
                <FileCheck className="w-4 h-4" />
                {s}
              </span>
            ))}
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
            Need a Token or Coin Valued?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Tell us about the asset, the date and what the valuation is for. We&apos;ll tell you
            what the work involves.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={company.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Book a free 30-minute call
            </a>
            <a
              href={`mailto:${company.email.primary}?subject=Digital Asset Valuation Inquiry`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Eran
            </a>
            <a
              href={company.phone.il.href}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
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
