import type { Metadata } from 'next';
import {
  Scale,
  Shield,
  TrendingUp,
  Handshake,
  CheckCircle,
  DollarSign,
  Percent,
  Droplets,
  Users,
  Vote,
  Lock,
  Trophy,
  ArrowRight,
  Phone,
  Mail,
  Calendar,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: 'Term Sheet Negotiation',
    description:
      'Expert guidance through investment term negotiations to secure favorable terms while maintaining investor relationships. Comprehensive term sheet review and strategic advisory.',
  };
}

/* -------------------------------------------------------------------------- */

const keyBenefits = [
  {
    icon: Scale,
    title: 'Balanced Terms',
    description: 'Achieve fair terms that protect founder interests while attracting investors',
  },
  {
    icon: Shield,
    title: 'Downside Protection',
    description: 'Minimize dilution and protect against unfavorable provisions',
  },
  {
    icon: TrendingUp,
    title: 'Market Intelligence',
    description: 'Leverage current market data to support your negotiation position',
  },
  {
    icon: Handshake,
    title: 'Relationship Focus',
    description: 'Maintain positive investor relationships throughout negotiations',
  },
];

const serviceOverviewPoints = [
  {
    title: 'Comprehensive Analysis',
    description: 'Detailed review of all economic and control provisions',
  },
  {
    title: 'Strategic Positioning',
    description: 'Develop negotiation strategy based on your priorities and leverage',
  },
  {
    title: 'Market Benchmarking',
    description: 'Compare terms against current market standards',
  },
  {
    title: 'Future Planning',
    description: 'Consider impact on future rounds and exit scenarios',
  },
];

const keyTerms = [
  { icon: DollarSign, label: 'Valuation & Price' },
  { icon: Percent, label: 'Dilution & Ownership' },
  { icon: Droplets, label: 'Liquidation Preferences' },
  { icon: Shield, label: 'Anti-Dilution Rights' },
  { icon: Users, label: 'Board Composition' },
  { icon: Vote, label: 'Voting Rights' },
  { icon: Lock, label: 'Protective Provisions' },
  { icon: Trophy, label: 'Vesting Schedules' },
];

const processSteps = [
  {
    step: 1,
    title: 'Term Sheet Review',
    description: 'Comprehensive analysis of proposed terms and identification of key issues',
  },
  {
    step: 2,
    title: 'Market Analysis',
    description: 'Benchmark terms against current market standards for your stage and sector',
  },
  {
    step: 3,
    title: 'Strategy Development',
    description: 'Create negotiation strategy prioritizing your key objectives',
  },
  {
    step: 4,
    title: 'Active Support',
    description: 'Ongoing advisory throughout negotiations until closing',
  },
];

const pricingTiers = [
  {
    name: 'Quick Review',
    price: '$1,000',
    subtitle: 'One-time term sheet review',
    popular: false,
    features: [
      'Detailed term sheet analysis',
      'Red flag identification',
      'Written recommendations',
      '1-hour consultation',
    ],
  },
  {
    name: 'Full Negotiation Support',
    price: '$2,500+',
    subtitle: 'Complete negotiation advisory',
    popular: true,
    features: [
      'Comprehensive term analysis',
      'Market benchmarking',
      'Negotiation strategy',
      'Ongoing support until close',
      'Document review',
    ],
  },
];

const faqs = [
  {
    q: 'When should I engage an advisor for term sheet negotiations?',
    a: 'Ideally, engage an advisor as soon as you receive a term sheet or even before, when you\'re preparing for fundraising. Early involvement allows for better positioning and strategy development.',
  },
  {
    q: 'What are the most important terms to negotiate?',
    a: 'Key terms include valuation, liquidation preferences, board composition, protective provisions, and anti-dilution rights. The importance of each term depends on your specific situation and goals.',
  },
  {
    q: 'Can you work alongside our legal counsel?',
    a: 'Absolutely. We complement legal counsel by providing business and financial perspective while they handle legal aspects. This combination ensures comprehensive protection of your interests.',
  },
  {
    q: 'How long does the negotiation process typically take?',
    a: 'Term sheet negotiations typically take 1-3 weeks, though complex deals may take longer. Having experienced advisors can actually speed up the process by avoiding common pitfalls.',
  },
];

/* -------------------------------------------------------------------------- */

export default function TermSheetNegotiationPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="py-16 sm:py-20"
        style={{
          background: 'linear-gradient(135deg, #800000 0%, #600000 100%)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <span className="inline-block bg-white text-maroon text-sm font-semibold px-3 py-1 rounded-full mb-6">
            Strategic Advisory
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">Term Sheet Negotiation</h1>
          <p className="text-lg text-white/80 mb-8">
            Expert guidance through investment term negotiations to secure favorable terms while
            maintaining investor relationships
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={company.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Schedule Consultation
            </a>
            <a
              href="#process"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyBenefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-maroon" />
                </div>
                <h5 className="text-lg font-bold mb-2">{benefit.title}</h5>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Navigate Complex Investment Terms with Confidence
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Term sheet negotiations set the foundation for your company&apos;s future. Our
                expert advisory ensures you understand every provision and its long-term
                implications.
              </p>
              <div className="space-y-4">
                {serviceOverviewPoints.map((point) => (
                  <div key={point.title} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-maroon flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>{point.title}:</strong>{' '}
                      <span className="text-gray-600">{point.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Key Terms We Analyze</h3>
              <div className="grid grid-cols-2 gap-4">
                {keyTerms.map((term) => (
                  <div key={term.label} className="flex items-center gap-2">
                    <term.icon className="w-4 h-4 text-maroon flex-shrink-0" />
                    <span className="text-sm">{term.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Our Negotiation Process</h2>
            <p className="text-lg text-gray-600">
              Strategic approach to securing favorable terms
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-maroon text-white text-xl font-bold flex items-center justify-center mx-auto mb-4">
                  {step.step}
                </div>
                <h5 className="text-lg font-bold mb-2">{step.title}</h5>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Investment in Your Success</h2>
            <p className="text-lg text-gray-600">
              Flexible engagement models to match your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border ${
                  tier.popular ? 'border-maroon ring-2 ring-maroon' : 'border-gray-200'
                }`}
              >
                {tier.popular && (
                  <div className="bg-maroon text-white text-center py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold mb-2">{tier.name}</h4>
                  <div className="text-4xl font-bold text-maroon mb-1">{tier.price}</div>
                  <p className="text-gray-500 text-sm mb-6">{tier.subtitle}</p>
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
                    className={`block w-full py-2.5 rounded-lg font-semibold transition-colors text-center ${
                      tier.popular
                        ? 'bg-maroon text-white hover:bg-maroon-dark'
                        : 'border border-maroon text-maroon hover:bg-maroon hover:text-white'
                    }`}
                  >
                    Get Started
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
                open={idx === 0}
              >
                <summary className="flex items-center justify-between cursor-pointer p-5 font-semibold text-gray-900 hover:bg-gray-50">
                  {faq.q}
                  <ArrowRight className="w-5 h-5 text-maroon group-open:rotate-90 transition-transform flex-shrink-0 ml-2" />
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 sm:py-20"
        style={{
          background: 'linear-gradient(135deg, #800000 0%, #600000 100%)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gold">Ready to Secure Better Terms?</h2>
          <p className="text-lg text-white/80 mb-8">
            Let&apos;s discuss your term sheet and develop a winning negotiation strategy
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={company.phone.il.href}
              className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href={`mailto:${company.email.primary}`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Us
            </a>
            <a
              href={company.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Schedule Meeting
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
