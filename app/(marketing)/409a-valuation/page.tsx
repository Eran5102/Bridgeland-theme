import type { Metadata } from 'next';
import {
  Shield,
  Clock,
  Users,
  CheckCircle,
  Check,
  Calendar,
  TrendingUp,
  AlertTriangle,
  Handshake,
  FileSignature,
  Rocket,
  Search,
  Calculator,
  FileText,
  MessageSquare,
  Award,
  Phone,
  Mail,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: '409A Valuation Services',
    description:
      'Fast, compliant, audit-ready 409A valuations for startups and growth companies. IRS-compliant common stock valuations with 14-day turnaround guarantee and comprehensive audit defense.',
  };
}

/* -------------------------------------------------------------------------- */

const heroFacts = [
  { label: 'Turnaround Time:', value: '14 business days' },
  { label: 'Pricing Range:', value: '$1,750 - $6,750' },
  { label: 'Validity Period:', value: '12 months' },
  { label: 'Audit Defense:', value: 'Included' },
  { label: 'Compliance:', value: 'IRS Section 409A' },
];

const features = [
  {
    icon: Shield,
    title: 'IRS Compliance',
    description:
      'Ensures your stock option program meets all IRS requirements under Section 409A, protecting your company and employees from tax penalties.',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description:
      'Guaranteed 14 business days from information receipt to draft report delivery. Most valuations completed even faster with our streamlined process.',
  },
  {
    icon: Users,
    title: 'Audit Defense',
    description:
      'Comprehensive audit defense included at no additional cost. We stand behind our work and support you through any IRS or audit inquiries.',
  },
];

const whenRequired = [
  {
    icon: Check,
    iconColor: 'text-green-600 bg-green-100',
    title: 'Initial Stock Option Grant',
    description:
      'First time issuing stock options to employees, contractors, or advisors. Required to establish fair market value for option exercise price.',
  },
  {
    icon: Calendar,
    iconColor: 'text-amber-600 bg-amber-100',
    title: 'Annual Refresh',
    description:
      '409A valuations are valid for 12 months. Companies typically refresh annually or after material events to maintain compliance.',
  },
  {
    icon: TrendingUp,
    iconColor: 'text-blue-600 bg-blue-100',
    title: 'After Fundraising',
    description:
      'New financing rounds, debt arrangements, or other capital events require updated valuations to reflect current fair market value.',
  },
  {
    icon: AlertTriangle,
    iconColor: 'text-maroon bg-maroon/10',
    title: 'Material Events',
    description:
      'Significant business changes, new partnerships, major contracts, or market developments may trigger the need for updated valuation.',
  },
];

const processSteps = [
  { icon: Handshake, title: 'Initial Consultation', description: 'Free discussion about your needs, timeline, and specific requirements.' },
  { icon: FileSignature, title: 'Engagement Letter', description: 'Formal agreement outlining scope, timeline, and deliverables.' },
  { icon: Rocket, title: 'Kick-off Meeting', description: 'Detailed discussion of methodology and data requirements.' },
  { icon: Search, title: 'Background Research', description: 'Market analysis, industry research, and competitive landscape study.' },
  { icon: Calculator, title: 'Modeling & Analysis', description: 'Financial modeling using industry-standard methodologies.' },
  { icon: FileText, title: 'Draft Report', description: 'Comprehensive draft report with detailed analysis and findings.' },
  { icon: MessageSquare, title: 'Management Review', description: 'Client review and feedback incorporation.' },
  { icon: Award, title: 'Final Delivery', description: 'Final report and certificate with ongoing support.' },
];

const pricingTiers = [
  {
    name: 'Early Stage',
    price: '$1,750',
    priceEnd: '- $2,750',
    popular: false,
    features: [
      'Pre-revenue to $2M ARR',
      'Simple cap structure',
      '14-day turnaround',
      'Audit defense included',
      '12-month validity',
    ],
  },
  {
    name: 'Growth Stage',
    price: '$3,250',
    priceEnd: '- $4,750',
    popular: true,
    features: [
      '$2M - $10M ARR',
      'Multiple funding rounds',
      'Complex preferences',
      '14-day turnaround',
      'Full audit support',
    ],
  },
  {
    name: 'Enterprise',
    price: '$5,250',
    priceEnd: '- $6,750',
    popular: false,
    features: [
      '$10M+ ARR',
      'Complex structures',
      'Multiple entities',
      'Priority support',
      'Custom reporting',
    ],
  },
];

/* -------------------------------------------------------------------------- */

export default function FourZeroNineAValuationPage() {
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
                  IRS Compliant
                </span>
                <span className="bg-amber-400 text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                  14-Day Guarantee
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">409A Valuation Services</h1>
              <p className="text-lg text-white/80 mb-6">
                Fast, compliant, audit-ready 409A valuations for startups and growth companies. Get
                your IRS-compliant common stock valuation with comprehensive audit defense included.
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
              <h5 className="text-maroon font-bold mb-3">409A Valuation Facts</h5>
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

      {/* What is a 409A Valuation */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">What is a 409A Valuation?</h2>
            <p className="text-lg text-gray-600">
              A 409A valuation is an independent appraisal of a company&apos;s common stock required
              by the IRS for companies issuing stock options to employees. It ensures compliance and
              protects against penalties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
              >
                <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-maroon" />
                </div>
                <h5 className="text-lg font-bold mb-2">{feature.title}</h5>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When Required */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            When is a 409A Valuation Required?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whenRequired.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${item.iconColor}`}
                  >
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-1">{item.title}</h5>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8-Step Process */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Our Proven 8-Step Process</h2>
            <p className="text-lg text-gray-600">
              Transparent, efficient, and thorough approach ensuring accuracy and compliance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="text-center group">
                <div className="w-12 h-12 rounded-full bg-maroon text-white text-lg font-bold flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  {idx + 1}
                </div>
                <div className="mb-2">
                  <step.icon className="w-5 h-5 text-maroon mx-auto" />
                </div>
                <h5 className="font-bold mb-1">{step.title}</h5>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Transparent Pricing</h2>
            <p className="text-lg text-gray-600">
              No hidden fees. Fair pricing based on company complexity and stage.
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
            Refresh valuations (within 12 months) receive 25% discount
          </p>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Our Valuation Methodology</h2>
            <p className="text-lg text-gray-600">
              We follow industry-standard approaches recommended by AICPA and accepted by the IRS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h5 className="text-lg font-bold mb-3 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-maroon" />
                Market Approach
              </h5>
              <p className="text-gray-600 text-sm mb-3">
                Analysis of comparable public companies and recent private transactions to establish
                market-based valuation multiples.
              </p>
              <ul className="space-y-1">
                {[
                  'Public company comparables',
                  'Private transaction analysis',
                  'Industry-specific multiples',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <ArrowRight className="w-4 h-4 text-maroon flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h5 className="text-lg font-bold mb-3 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-maroon" />
                Income Approach
              </h5>
              <p className="text-gray-600 text-sm mb-3">
                Discounted cash flow analysis based on projected financial performance and
                risk-adjusted discount rates.
              </p>
              <ul className="space-y-1">
                {['DCF modeling', 'Risk assessment', 'Terminal value calculation'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <ArrowRight className="w-4 h-4 text-maroon flex-shrink-0" />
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
            Ready for Your 409A Valuation?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Get started today with a free consultation. Most clients receive their draft report
            within 10 business days.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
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
              href={company.phone.il.href}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call {company.phone.il.display}
            </a>
            <a
              href={`mailto:${company.email.primary}?subject=409A Valuation Inquiry`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Eran
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <Clock className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">14-Day Guarantee</div>
            </div>
            <div className="text-center">
              <Shield className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">Audit Defense</div>
            </div>
            <div className="text-center">
              <Award className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">IRS Compliant</div>
            </div>
          </div>

          <p className="mt-8 text-sm text-white/70">
            Keeping your cap table in a spreadsheet? You can manage it free on{' '}
            <a
              href={company.value8.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline hover:text-gold"
            >
              Value8
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
