import type { Metadata } from 'next';
import {
  Layers,
  PieChart,
  Users,
  Network,
  Scale,
  Route,
  TrendingUp,
  Handshake,
  Rocket,
  CheckCircle,
  ArrowRight,
  Shield,
  PlusCircle,
  Timer,
  FileSpreadsheet,
  BarChart3,
  Gauge,
  Wrench,
  Lightbulb,
  Phone,
  Mail,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: 'Exit Waterfall Analysis',
    description:
      'Comprehensive modeling of exit scenarios and liquidation preferences to understand stakeholder distributions across different valuation outcomes and exit strategies.',
  };
}

/* -------------------------------------------------------------------------- */

const heroFacts = [
  { label: 'Turnaround Time:', value: '1-2 weeks' },
  { label: 'Pricing Range:', value: '$1,500 - $5,000' },
  { label: 'Scenarios Modeled:', value: 'Multiple exits' },
  { label: 'Format:', value: 'Interactive Excel' },
  { label: 'Updates:', value: 'Cap table changes' },
];

const overviewCards = [
  {
    icon: Layers,
    title: 'Liquidation Preferences',
    description:
      'Models how different liquidation preferences affect distributions, including non-participating, participating, and capped participating preferred.',
  },
  {
    icon: PieChart,
    title: 'Multiple Scenarios',
    description:
      'Analysis across various exit valuations to understand when conversion becomes optimal and how returns vary by stakeholder group.',
  },
  {
    icon: Users,
    title: 'Stakeholder Impact',
    description:
      'Clear visualization of how founders, employees, and investors are affected by different exit outcomes and strategic decisions.',
  },
];

const keyComponents = [
  {
    icon: Network,
    iconColor: 'text-green-600 bg-green-100',
    title: 'Capital Structure',
    description:
      'Complete mapping of all securities including common stock, preferred shares, options, warrants, and convertible instruments.',
    items: [
      'Founder common shares',
      'Employee option pool',
      'Multiple preferred series',
      'Convertible notes & SAFEs',
    ],
  },
  {
    icon: Scale,
    iconColor: 'text-blue-600 bg-blue-100',
    title: 'Rights & Preferences',
    description:
      'Detailed analysis of liquidation preferences, participation rights, anti-dilution provisions, and dividend policies.',
    items: [
      'Liquidation multiples',
      'Participation caps',
      'Senior vs. pari passu',
      'Conversion triggers',
    ],
  },
  {
    icon: Route,
    iconColor: 'text-amber-600 bg-amber-100',
    title: 'Exit Strategies',
    description:
      'Modeling different exit scenarios including strategic acquisition, financial buyer sale, and IPO distributions.',
    items: [
      'M&A cash transactions',
      'Stock-for-stock deals',
      'IPO liquidity events',
      'Partial liquidity scenarios',
    ],
  },
  {
    icon: TrendingUp,
    iconColor: 'text-maroon bg-maroon/10',
    title: 'Scenario Analysis',
    description:
      'Multiple valuation scenarios to understand breakpoints and optimal outcomes for different stakeholder groups.',
    items: [
      'Downside protection analysis',
      'Upside participation modeling',
      'Conversion breakpoint identification',
      'Return optimization strategies',
    ],
  },
];

const preferredTypes = [
  {
    icon: Shield,
    title: 'Non-Participating Preferred',
    description:
      'Holders receive liquidation preference OR convert to common stock, whichever provides greater return. Cannot participate in both.',
    example:
      '$2M investment with 1x liquidation preference. In $10M exit, converts to common for higher return than $2M preference.',
  },
  {
    icon: PlusCircle,
    title: 'Participating Preferred',
    description:
      'Holders receive liquidation preference AND participate in remaining proceeds on as-converted basis. "Double-dip" protection.',
    example:
      '$2M investment gets $2M preference PLUS pro-rata share of remaining $8M in $10M exit.',
  },
  {
    icon: Timer,
    title: 'Capped Participating',
    description:
      'Participating preferred with maximum return cap, typically 2-3x the original investment amount.',
    example:
      '$2M investment with 3x cap receives maximum $6M regardless of total exit value above that threshold.',
  },
  {
    icon: Layers,
    title: 'Senior Preferred',
    description:
      'Higher priority in liquidation waterfall. Gets paid before junior preferred classes and common stock.',
    example:
      'Series B gets liquidation preference before Series A, providing additional downside protection.',
  },
];

const useCases = [
  {
    icon: Handshake,
    iconColor: 'text-green-600 bg-green-100',
    title: 'Fundraising Decisions',
    description:
      'Understand dilution impact and optimal terms before accepting investor term sheets or negotiating new rounds.',
  },
  {
    icon: Rocket,
    iconColor: 'text-maroon bg-maroon/10',
    title: 'Exit Planning',
    description:
      'Strategic exit preparation to understand minimum acceptable offers and optimal exit timing for stakeholders.',
  },
  {
    icon: Users,
    iconColor: 'text-amber-600 bg-amber-100',
    title: 'Employee Communication',
    description:
      'Transparent communication with employees about potential option value across different exit scenarios.',
  },
];

const pricingTiers = [
  {
    name: 'Basic Analysis',
    price: '$1,500',
    priceEnd: '- $2,500',
    popular: false,
    features: [
      'Simple cap structure',
      '1-2 preferred series',
      '5 exit scenarios',
      '1-week delivery',
      'Excel model included',
    ],
  },
  {
    name: 'Comprehensive',
    price: '$3,000',
    priceEnd: '- $4,000',
    popular: true,
    features: [
      'Complex structures',
      'Multiple preferred series',
      '10+ exit scenarios',
      '2-week delivery',
      'Presentation included',
    ],
  },
  {
    name: 'Enterprise',
    price: '$4,500',
    priceEnd: '- $5,000',
    popular: false,
    features: [
      'Highly complex structures',
      'Multiple entities',
      'Custom scenarios',
      'Priority support',
      'Training session',
    ],
  },
];

/* -------------------------------------------------------------------------- */

export default function WaterfallAnalysisPage() {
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
                  Exit Planning
                </span>
                <span className="bg-amber-400 text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                  Cap Table Analysis
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">Exit Waterfall Analysis</h1>
              <p className="text-lg text-white/80 mb-6">
                Comprehensive modeling of exit scenarios and liquidation preferences to understand
                stakeholder distributions across different valuation outcomes and exit strategies.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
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
              <h5 className="text-maroon font-bold mb-3">Waterfall Analysis Facts</h5>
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

      {/* What is Exit Waterfall */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What is Exit Waterfall Analysis?
            </h2>
            <p className="text-lg text-gray-600">
              A detailed financial model that shows how proceeds from an exit event (M&A or IPO) are
              distributed among all stakeholders based on their rights, preferences, and ownership
              percentages.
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

      {/* Key Components */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Key Components Analyzed</h2>
            <p className="text-lg text-gray-600">
              Comprehensive analysis of all factors affecting exit distributions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {keyComponents.map((comp) => (
              <div
                key={comp.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${comp.iconColor}`}
                  >
                    <comp.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">{comp.title}</h5>
                    <p className="text-gray-600 text-sm mb-3">{comp.description}</p>
                    <ul className="space-y-1">
                      {comp.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                          {item}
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

      {/* Preferred Stock Types */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Preferred Stock Structures Analyzed
            </h2>
            <p className="text-lg text-gray-600">
              Understanding how different preferred stock types affect exit distributions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {preferredTypes.map((type) => (
              <div
                key={type.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100"
              >
                <h5 className="text-maroon font-bold mb-2 flex items-center gap-2">
                  <type.icon className="w-5 h-5" />
                  {type.title}
                </h5>
                <p className="text-gray-600 text-sm mb-3">{type.description}</p>
                <div className="bg-gray-50 border-l-4 border-maroon p-3 rounded-r">
                  <strong className="text-sm">Example:</strong>{' '}
                  <span className="text-sm text-gray-600">{type.example}</span>
                </div>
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
              When You Need Waterfall Analysis
            </h2>
            <p className="text-lg text-gray-600">
              Critical scenarios requiring detailed exit distribution modeling
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((uc) => (
              <div
                key={uc.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${uc.iconColor}`}
                >
                  <uc.icon className="w-6 h-6" />
                </div>
                <h5 className="text-lg font-bold mb-2">{uc.title}</h5>
                <p className="text-gray-600 text-sm">{uc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Transparent Pricing</h2>
            <p className="text-lg text-gray-600">
              Fair pricing based on cap table complexity and number of scenarios modeled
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
            Updates for cap table changes available at discounted rates
          </p>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">What You&apos;ll Receive</h2>
            <p className="text-lg text-gray-600">
              Complete waterfall analysis package with interactive models and clear documentation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-green-600" />
                Interactive Excel Model
              </h5>
              <ul className="space-y-2">
                {[
                  'Dynamic waterfall calculations',
                  'Scenario sensitivity analysis',
                  'Stakeholder distribution tables',
                  'Conversion breakpoint analysis',
                  'Visual charts and graphs',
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
                <BarChart3 className="w-5 h-5 text-maroon" />
                Executive Summary Report
              </h5>
              <ul className="space-y-2">
                {[
                  'Key findings and insights',
                  'Optimal outcome scenarios',
                  'Strategic recommendations',
                  'Comparison tables',
                  'Action items for management',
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
            Ready for Exit Waterfall Analysis?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Get clarity on your exit distributions and make informed decisions about your cap table.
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
              href={`mailto:${company.email.primary}?subject=Waterfall Analysis Inquiry`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Eran
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <Gauge className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">Fast Delivery</div>
            </div>
            <div className="text-center">
              <Wrench className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">Interactive Models</div>
            </div>
            <div className="text-center">
              <Lightbulb className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">Strategic Insights</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
