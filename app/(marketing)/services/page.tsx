import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Gavel,
  Building2,
  Droplets,
  Coins,
  Calculator,
  Globe,
  PieChart,
  ShieldCheck,
  Users,
  GraduationCap,
  ArrowRight,
  CheckCircle,
  Phone,
  Mail,
  Calendar,
  Shield,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: 'Financial Advisory Services',
    description:
      'Comprehensive financial advisory services including 409A valuations, company valuations, digital asset valuation, waterfall analysis, transfer pricing, and term sheet negotiation.',
  };
}

/* -------------------------------------------------------------------------- */

const coreServices = [
  {
    icon: Gavel,
    title: '409A Valuation',
    badge: 'Most Popular',
    badgeColor: 'bg-green-100 text-green-800',
    description:
      'IRS-compliant equity valuations for stock option programs and financial reporting with 14-day turnaround guarantee and comprehensive audit defense.',
    priceRange: '$2,500 - $7,500',
    timeline: '1-2 weeks',
    features: [
      'IRS-compliant valuation report',
      'Board resolution template',
      'Comprehensive audit defense',
      'Cap table analysis',
    ],
    href: '/409a-valuation',
  },
  {
    icon: Building2,
    title: 'Company Valuation',
    badge: 'Comprehensive',
    badgeColor: 'bg-blue-100 text-blue-800',
    description:
      'Comprehensive business valuations for M&A transactions, financial reporting, and strategic planning using industry best practices and methodologies.',
    priceRange: '$5,000 - $15,000',
    timeline: '2-4 weeks',
    features: [
      'Multiple valuation approaches',
      'Market analysis & benchmarking',
      'Financial model review',
      'Executive summary',
    ],
    href: '/company-valuation',
  },
  {
    icon: Droplets,
    title: 'Exit Waterfall Analysis',
    badge: 'Strategic',
    badgeColor: 'bg-amber-100 text-amber-800',
    description:
      'Detailed analysis of liquidation preferences and exit distribution scenarios for complex capital structures and investment decisions.',
    priceRange: '$1,500 - $5,000',
    timeline: '1-2 weeks',
    features: [
      'Scenario modeling',
      'Distribution analysis',
      'Interactive Excel model',
      'Executive summary',
    ],
    href: '/waterfall-analysis',
  },
  {
    icon: Coins,
    title: 'Digital Asset & Crypto Valuation',
    badge: 'On-Chain Evidence',
    badgeColor: 'bg-maroon/10 text-maroon',
    description:
      'Fair value for thinly traded tokens, tokens with no market yet, and large or restricted positions, under ASC 820 and IFRS 13.',
    priceRange: 'Custom quote',
    timeline: 'Scoped per engagement',
    features: [
      'Active market assessment',
      'Fair value hierarchy classification',
      'Marketability discounts',
      'Audit and tax support',
    ],
    href: '/digital-asset-valuation',
  },
];

const additionalServices = [
  {
    icon: Calculator,
    title: 'Financial Modeling',
    description: 'Custom financial models for fundraising, planning, and investment analysis.',
    price: '$2,000',
    href: '/calculators',
  },
  {
    icon: Globe,
    title: 'Transfer Pricing Studies',
    description:
      'OECD-compliant transfer pricing documentation for cross-border transactions and Israeli tax compliance.',
    price: '$5,000',
    href: '/transfer-pricing-studies',
  },
  {
    icon: PieChart,
    title: 'Cap Table Management',
    description: 'Equity structure analysis and ongoing cap table maintenance and modeling.',
    price: '$500',
    href: null,
  },
  {
    icon: ShieldCheck,
    title: 'Compliance Advisory',
    description: 'Regulatory compliance support and audit defense for financial reporting.',
    price: '$1,500',
    href: null,
  },
  {
    icon: Users,
    title: 'Strategic Advisory',
    description: 'Board advisory services and strategic planning for growth-stage companies.',
    price: 'Custom Quote',
    href: null,
  },
  {
    icon: GraduationCap,
    title: 'Training & Workshops',
    description: 'Educational sessions on valuation, cap tables, and financial modeling.',
    price: '$2,500',
    href: null,
  },
];

const processSteps = [
  {
    step: 1,
    title: 'Initial Consultation',
    description:
      'Understanding your business, requirements, and objectives through detailed discussion.',
  },
  {
    step: 2,
    title: 'Engagement & Planning',
    description:
      'Formal agreement outlining scope, timeline, deliverables, and project methodology.',
  },
  {
    step: 3,
    title: 'Analysis & Modeling',
    description:
      'Comprehensive research, financial modeling, and analysis using industry best practices.',
  },
  {
    step: 4,
    title: 'Delivery & Support',
    description: 'Final report delivery with comprehensive support and ongoing audit defense.',
  },
];

const pricingPrinciples = [
  {
    title: 'No Hidden Fees',
    description: 'All costs are clearly outlined upfront with no surprise charges.',
  },
  {
    title: 'Competitive Rates',
    description: 'Fair pricing that reflects our expertise and service quality.',
  },
  {
    title: 'Value-Based Pricing',
    description: 'Pricing based on project complexity and value delivered.',
  },
  {
    title: 'Flexible Payment Terms',
    description: 'Accommodating payment schedules for your business needs.',
  },
];

const pricingComparison = [
  { service: '409A Valuation', timeline: '1-2 weeks turnaround', price: '$2,500 - $7,500' },
  { service: 'Company Valuation', timeline: '2-4 weeks turnaround', price: '$5,000 - $15,000' },
  { service: 'Waterfall Analysis', timeline: '1-2 weeks turnaround', price: '$1,500 - $5,000' },
  { service: 'Digital Asset Valuation', timeline: 'Scoped per engagement', price: 'Custom quote' },
];

/* -------------------------------------------------------------------------- */

export default function ServicesPage() {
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
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">
              Comprehensive Financial Advisory Services
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Expert valuation and strategic financial advisory services designed to help your
              company navigate complex financial decisions with confidence and precision.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm text-white/70">Valuations Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">$2B+</div>
                <div className="text-sm text-white/70">Assets Valued</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">14 Days</div>
                <div className="text-sm text-white/70">Average Turnaround</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-maroon mb-3">Our Core Services</h2>
            <p className="text-lg text-gray-600">
              Specialized expertise across all aspects of business valuation and financial advisory
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {coreServices.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-6 h-6 text-maroon" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{service.title}</h3>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${service.badgeColor}`}
                    >
                      {service.badge}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{service.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-xs text-gray-500">Price Range</div>
                    <div className="font-bold text-maroon">{service.priceRange}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Timeline</div>
                    <div className="font-bold">{service.timeline}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-2">Includes:</div>
                  <ul className="space-y-1">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.href}
                  className="inline-flex items-center justify-center gap-2 w-full bg-maroon text-white py-2.5 rounded-lg font-semibold hover:bg-maroon-dark transition-colors"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-maroon mb-3">
              Additional Services
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive financial advisory solutions tailored to your specific needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
              >
                <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-6 h-6 text-maroon" />
                </div>
                <h4 className="text-lg font-bold mb-2">{service.title}</h4>
                <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                <div className="mb-3">
                  <div className="text-xs text-gray-500">Starting at</div>
                  <div className="font-semibold text-maroon">{service.price}</div>
                </div>
                {service.href ? (
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1 text-sm text-maroon font-semibold border border-maroon rounded-lg px-4 py-2 hover:bg-maroon hover:text-white transition-colors"
                  >
                    Learn More
                  </Link>
                ) : (
                  <a
                    href={company.booking.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-maroon font-semibold border border-maroon rounded-lg px-4 py-2 hover:bg-maroon hover:text-white transition-colors"
                  >
                    Get Quote
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-maroon mb-3">Our Proven Process</h2>
            <p className="text-lg text-gray-600">
              A systematic approach ensuring accuracy, transparency, and actionable insights
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-maroon text-white text-xl font-bold flex items-center justify-center mx-auto mb-4">
                  {step.step}
                </div>
                <h4 className="text-lg font-bold mb-2">{step.title}</h4>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-maroon mb-4">
                Transparent Pricing
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Our pricing is straightforward, competitive, and designed to deliver exceptional
                value without hidden fees or surprise costs.
              </p>
              <div className="space-y-4">
                {pricingPrinciples.map((principle) => (
                  <div key={principle.title} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-semibold">{principle.title}</h5>
                      <p className="text-gray-600 text-sm">{principle.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="text-xl font-bold text-maroon mb-4">Service Comparison</h4>
              <div className="divide-y divide-gray-200">
                {pricingComparison.map((item) => (
                  <div
                    key={item.service}
                    className="flex justify-between items-center py-3 hover:bg-gray-50 rounded px-2"
                  >
                    <div>
                      <div className="font-semibold">{item.service}</div>
                      <div className="text-xs text-gray-500">{item.timeline}</div>
                    </div>
                    <div className="text-maroon font-bold text-sm">{item.price}</div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-6">
                <a
                  href={company.booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-maroon text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-maroon-dark transition-colors"
                >
                  Get Custom Quote
                </a>
              </div>
            </div>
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gold">Ready to Get Started?</h2>
          <p className="text-lg text-white/80 mb-8">
            Schedule a consultation to discuss your specific valuation and financial advisory needs.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <a
              href={company.phone.il.href}
              className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call {company.phone.il.display}
            </a>
            <a
              href={`mailto:${company.email.primary}?subject=Services Inquiry`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Consultation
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

          <p className="text-sm text-white/60 flex items-center justify-center gap-2">
            <Shield className="w-4 h-4" />
            Trusted by 500+ companies -- 14-day turnaround guarantee -- Audit defense included
          </p>
        </div>
      </section>
    </>
  );
}
