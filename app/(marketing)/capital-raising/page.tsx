import type { Metadata } from 'next';
import {
  Target,
  Users,
  Handshake,
  Rocket,
  FileBarChart,
  Search,
  Scale,
  CheckCircle,
  TrendingUp,
  Sprout,
  ArrowRight,
  ClipboardCheck,
  Phone,
  Mail,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: 'Capital Raising Advisory',
    description:
      'Strategic guidance for fundraising and investor engagement. From pre-seed to Series C+, we help companies navigate venture capital and growth financing with 15+ years of experience.',
  };
}

/* -------------------------------------------------------------------------- */

const heroFacts = [
  { label: 'Timeline:', value: '3-6 weeks' },
  { label: 'Pricing Range:', value: '$3,000 - $12,000' },
  { label: 'Success Rate:', value: '85%+ funded' },
  { label: 'Average Raise:', value: '$2M - $10M' },
  { label: 'Experience:', value: 'Investment Banking' },
];

const overviewCards = [
  {
    icon: Target,
    title: 'Fundraising Strategy',
    description:
      'Develop comprehensive fundraising strategies aligned with your business goals, market timing, and investor landscape.',
  },
  {
    icon: Users,
    title: 'Investor Targeting',
    description:
      'Identify and target the right investors based on stage, sector focus, and strategic value-add capabilities.',
  },
  {
    icon: Handshake,
    title: 'Deal Negotiation',
    description:
      'Expert support in term sheet negotiation, due diligence management, and deal structure optimization.',
  },
];

const services = [
  {
    icon: Rocket,
    iconColor: 'text-green-600 bg-green-100',
    title: 'Pre-Fundraising Preparation',
    description:
      'Strategic preparation before entering the fundraising process to maximize success probability and valuation outcomes.',
    features: [
      'Fundraising readiness assessment',
      'Business model optimization',
      'Financial model preparation',
      'KPI improvement strategies',
    ],
  },
  {
    icon: FileBarChart,
    iconColor: 'text-blue-600 bg-blue-100',
    title: 'Pitch Deck Development',
    description:
      'Create compelling investor presentations that tell your story effectively and drive investor interest.',
    features: [
      'Narrative development',
      'Market sizing & positioning',
      'Financial projections',
      'Competitive analysis',
    ],
  },
  {
    icon: Search,
    iconColor: 'text-amber-600 bg-amber-100',
    title: 'Investor Research & Outreach',
    description:
      'Systematic investor identification, research, and outreach to build a strong pipeline of qualified investors.',
    features: [
      'Investor database access',
      'Stage & sector matching',
      'Warm introduction facilitation',
      'Pipeline management',
    ],
  },
  {
    icon: Scale,
    iconColor: 'text-maroon bg-maroon/10',
    title: 'Valuation & Term Negotiation',
    description:
      'Expert guidance on valuation benchmarking, term sheet negotiation, and deal structure optimization.',
    features: [
      'Valuation benchmarking',
      'Term sheet analysis',
      'Negotiation strategy',
      'Deal structure advice',
    ],
  },
];

const stages = [
  {
    title: 'Pre-Seed & Seed',
    range: '$100K - $2M',
    description:
      'Early-stage fundraising for product development, market validation, and initial team building.',
    items: [
      'Angel investor outreach',
      'Micro VC targeting',
      'SAFE/convertible structuring',
      'MVP validation strategies',
    ],
    popular: false,
  },
  {
    title: 'Series A & B',
    range: '$2M - $15M',
    description:
      'Growth capital for scaling operations, market expansion, and team development.',
    items: [
      'Institutional VC outreach',
      'Growth metrics optimization',
      'Board composition planning',
      'Liquidation preference negotiation',
    ],
    popular: true,
  },
  {
    title: 'Series C+',
    range: '$15M+',
    description:
      'Late-stage funding for market leadership, M&A activity, and pre-IPO preparation.',
    items: [
      'Growth equity firms',
      'Strategic investor targeting',
      'IPO readiness assessment',
      'Exit strategy planning',
    ],
    popular: false,
  },
];

const processSteps = [
  { title: 'Assessment', description: 'Comprehensive fundraising readiness evaluation and gap analysis.' },
  { title: 'Strategy', description: 'Develop fundraising strategy, timeline, and investor targeting plan.' },
  { title: 'Materials', description: 'Create compelling pitch deck, financial model, and supporting documents.' },
  { title: 'Outreach', description: 'Systematic investor outreach and meeting coordination.' },
  { title: 'Pitching', description: 'Support pitch presentations and investor communications.' },
  { title: 'Negotiation', description: 'Term sheet negotiation and deal structure optimization.' },
  { title: 'Due Diligence', description: 'Manage due diligence process and investor requirements.' },
  { title: 'Closing', description: 'Final documentation and funding completion support.' },
];

const pricingTiers = [
  {
    name: 'Advisory Package',
    price: '$3,000',
    priceEnd: '- $5,000',
    popular: false,
    features: [
      'Strategy development',
      'Pitch deck review',
      'Investor targeting',
      'Monthly check-ins',
      'Email support',
    ],
  },
  {
    name: 'Full Service',
    price: '$7,000',
    priceEnd: '- $10,000',
    popular: true,
    features: [
      'Complete process management',
      'Investor outreach',
      'Pitch coaching',
      'Term negotiation support',
      'Due diligence management',
    ],
  },
  {
    name: 'Success Fee Model',
    price: '2-4%',
    priceEnd: 'of funds raised',
    popular: false,
    features: [
      'No upfront fees',
      'Aligned incentives',
      'Full service engagement',
      'Success-based payment',
      'Series A/B rounds',
    ],
  },
];

const successStories = [
  {
    amount: '$3.5M',
    label: 'Series A - SaaS Platform',
    description:
      'Helped B2B SaaS company raise Series A from top-tier VC with 15x oversubscription and strategic investor participation.',
  },
  {
    amount: '$1.2M',
    label: 'Seed - FinTech Startup',
    description:
      'Strategic seed funding for FinTech company with participation from industry-leading investors and accelerator programs.',
  },
  {
    amount: '$8M',
    label: 'Series B - Healthcare Tech',
    description:
      'Growth funding for healthcare technology company with strategic corporate investor and expansion capital.',
  },
];

/* -------------------------------------------------------------------------- */

export default function CapitalRaisingPage() {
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
                  Strategic Advisory
                </span>
                <span className="bg-amber-400 text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                  15+ Years Experience
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">Capital Raising Advisory</h1>
              <p className="text-lg text-white/80 mb-6">
                Strategic guidance for fundraising and investor engagement. From pre-seed to Series
                C+, we help companies navigate the complex world of venture capital and growth
                financing.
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
              <h5 className="text-maroon font-bold mb-3">Capital Raising Overview</h5>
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
              Strategic Capital Raising Advisory
            </h2>
            <p className="text-lg text-gray-600">
              Navigate the fundraising process with confidence. From strategy development to deal
              closure, we provide the expertise and connections you need to secure growth capital
              successfully.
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
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Comprehensive Fundraising Support
            </h2>
            <p className="text-lg text-gray-600">
              End-to-end capital raising services from initial strategy to successful closure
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

      {/* Fundraising Stages */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Fundraising Stages We Support
            </h2>
            <p className="text-lg text-gray-600">
              Tailored advisory for every stage of company growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stages.map((stage) => (
              <div
                key={stage.title}
                className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border ${
                  stage.popular ? 'border-maroon ring-2 ring-maroon' : 'border-gray-100'
                }`}
              >
                {stage.popular && (
                  <div className="bg-maroon text-white text-center py-1.5 text-sm font-semibold">
                    Most Active
                  </div>
                )}
                <div className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                    {stage.title.includes('Seed') ? (
                      <Sprout className="w-6 h-6 text-maroon" />
                    ) : stage.title.includes('A') ? (
                      <TrendingUp className="w-6 h-6 text-maroon" />
                    ) : (
                      <Rocket className="w-6 h-6 text-maroon" />
                    )}
                  </div>
                  <h5 className="text-lg font-bold mb-2">{stage.title}</h5>
                  <div className="text-maroon font-semibold mb-3">{stage.range}</div>
                  <p className="text-gray-600 text-sm mb-4">{stage.description}</p>
                  <ul className="space-y-1 text-left">
                    {stage.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                        <ArrowRight className="w-4 h-4 text-maroon flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Our Fundraising Process</h2>
            <p className="text-lg text-gray-600">
              Systematic approach to maximize fundraising success and minimize time to close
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

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Investment in Your Success</h2>
            <p className="text-lg text-gray-600">
              Transparent pricing based on engagement scope and fundraising stage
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
            Custom packages available for complex or multi-stage fundraising
          </p>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Fundraising Success Stories</h2>
            <p className="text-lg text-gray-600">
              Real results from companies we&apos;ve helped raise capital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story) => (
              <div
                key={story.label}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
              >
                <div className="text-3xl font-bold text-maroon mb-2">{story.amount}</div>
                <h6 className="font-bold mb-2">{story.label}</h6>
                <p className="text-gray-600 text-sm">{story.description}</p>
              </div>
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gold">Ready to Raise Capital?</h2>
          <p className="text-lg text-white/80 mb-8">
            Let&apos;s discuss your fundraising goals and develop a winning strategy together.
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
              href={`mailto:${company.email.primary}?subject=Capital Raising Inquiry`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Eran
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold">85%+</div>
              <div className="text-sm text-white/80">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">$50M+</div>
              <div className="text-sm text-white/80">Funds Raised</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">15+</div>
              <div className="text-sm text-white/80">Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
