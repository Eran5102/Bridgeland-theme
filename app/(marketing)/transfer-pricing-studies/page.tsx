import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Globe,
  Scale,
  FileText,
  AlertTriangle,
  ShieldCheck,
  Handshake,
  SearchCheck,
  ClipboardCheck,
  CheckCircle,
  ArrowRight,
  Tag,
  Calculator,
  TrendingUp,
  Percent,
  Building2,
  Phone,
  Mail,
  Calendar,
  Info,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: 'Transfer Pricing Studies',
    description:
      'OECD-compliant transfer pricing documentation for multinational companies. Arm\'s length principle compliance, Israeli tax authority acceptance, and comprehensive audit defense.',
  };
}

/* -------------------------------------------------------------------------- */

const heroFacts = [
  { label: 'Turnaround Time:', value: '3-6 weeks' },
  { label: 'Pricing Range:', value: '$5,000 - $15,000' },
  { label: 'Validity Period:', value: '12 months' },
  { label: 'Compliance:', value: 'OECD Guidelines' },
  { label: 'Tax Authority:', value: 'Israeli ITA' },
];

const overviewCards = [
  {
    icon: Globe,
    title: 'OECD Compliance',
    description:
      'Full compliance with OECD Transfer Pricing Guidelines, including BEPS Action 13 Master File and Local File documentation requirements.',
  },
  {
    icon: Scale,
    title: "Arm's Length Principle",
    description:
      'Rigorous economic analysis ensuring related party transactions meet arm\'s length standards using comparable uncontrolled price, cost-plus, or profit split methods.',
  },
  {
    icon: FileText,
    title: 'Israeli Tax Authority',
    description:
      'Expert knowledge of Israeli Transfer Pricing Circular 2/2006 and compliance with Israeli Tax Authority documentation requirements and audit procedures.',
  },
];

const risksBenefits = {
  risks: [
    'Tax penalties up to 30% of unpaid taxes in Israel',
    'Criminal liability for tax evasion (up to 7 years imprisonment)',
    'Double taxation without relief from foreign tax credits',
    'Reputational damage and increased audit scrutiny',
    'Disallowance of intercompany charges and deductions',
  ],
  benefits: [
    'Reduced audit risk and penalty protection',
    'Safe harbor from penalties with contemporaneous documentation',
    'Burden of proof shifted to tax authorities in audits',
    'Advance Pricing Agreement (APA) eligibility',
    'Efficient tax planning and cash flow management',
  ],
};

const tpServices = [
  {
    icon: FileText,
    title: 'Transfer Pricing Study',
    description:
      'Comprehensive documentation of intercompany transactions including functional analysis, economic analysis, and benchmarking studies.',
    items: [
      'Functional and risk analysis',
      'Transfer pricing method selection and justification',
      'Benchmarking analysis with comparable companies',
      "Documentation of arm's length pricing",
      'Master File and Local File preparation',
    ],
  },
  {
    icon: Handshake,
    title: 'Advance Pricing Agreements',
    description:
      'Bilateral or unilateral APAs with Israeli Tax Authority providing certainty and reducing compliance burden for future periods.',
    items: [
      'APA strategy and feasibility assessment',
      'Economic analysis and position papers',
      'Tax authority negotiation support',
      'Annual compliance monitoring',
      'Rollback provisions for prior years',
    ],
  },
  {
    icon: SearchCheck,
    title: 'Transfer Pricing Audit Support',
    description:
      'Defense and representation during Israeli Tax Authority transfer pricing audits and appeals process.',
    items: [
      'Audit defense strategy development',
      'Information requests response management',
      'Expert testimony and position papers',
      'Negotiation with tax examiners',
      'Appeals and litigation support',
    ],
  },
  {
    icon: ClipboardCheck,
    title: 'Annual TP Compliance Updates',
    description:
      'Ongoing annual updates to transfer pricing documentation ensuring continuous compliance with current regulations and transaction changes.',
    items: [
      'Annual benchmarking refresh',
      'Documentation updates for new transactions',
      'Regulatory monitoring and compliance alerts',
      'Financial data updates and reconciliation',
      'Country-by-Country Reporting (CbCR)',
    ],
  },
];

const tpMethods = [
  { icon: Tag, title: 'CUP Method', description: 'Comparable Uncontrolled Price - comparing prices charged in controlled transactions to comparable uncontrolled transactions' },
  { icon: Calculator, title: 'Cost Plus Method', description: 'Adding an appropriate markup to the costs incurred by the supplier of goods or services in a controlled transaction' },
  { icon: TrendingUp, title: 'Resale Price Method', description: 'Starting with the resale price and subtracting an appropriate gross margin representing functions performed' },
  { icon: Percent, title: 'TNMM', description: 'Transactional Net Margin Method - examining net profit margin relative to an appropriate base (costs, sales, assets)' },
  { icon: Scale, title: 'Profit Split Method', description: 'Splitting combined profits from controlled transactions based on relative value contributions of each party' },
  { icon: Building2, title: 'Other Methods', description: "Unspecified methods may be used when traditional methods cannot be reliably applied to determine arm's length pricing" },
];

const processSteps = [
  {
    step: 1,
    title: 'Information Gathering',
    description: 'Collect organizational structure, financial data, intercompany agreements, and functional profiles of all related entities.',
  },
  {
    step: 2,
    title: 'Functional Analysis',
    description: 'Analyze functions performed, assets employed, and risks assumed by each party to the intercompany transactions.',
  },
  {
    step: 3,
    title: 'Economic Analysis',
    description: 'Select most appropriate transfer pricing method and conduct benchmarking study using comparable companies and transactions.',
  },
  {
    step: 4,
    title: 'Documentation',
    description: 'Prepare comprehensive Master File and Local File documentation meeting OECD and Israeli Tax Authority requirements.',
  },
];

const pricingTiers = [
  {
    name: 'Basic Study',
    price: '$5,000',
    priceEnd: '- $8,000',
    popular: false,
    features: [
      'Single jurisdiction',
      '1-2 transaction types',
      'Basic benchmarking study',
      'Local File only',
      '3-4 week turnaround',
    ],
  },
  {
    name: 'Standard Study',
    price: '$8,000',
    priceEnd: '- $12,000',
    popular: true,
    features: [
      'Multi-jurisdiction coverage',
      '3-5 transaction types',
      'Comprehensive benchmarking',
      'Master File + Local File',
      '4-5 week turnaround',
      'Intangibles analysis',
    ],
  },
  {
    name: 'Complex Study',
    price: '$12,000',
    priceEnd: '- $15,000+',
    popular: false,
    features: [
      'Multiple jurisdictions',
      '5+ transaction types',
      'Advanced economic modeling',
      'Full three-tier documentation',
      '5-6 week turnaround',
      'Intangibles & cost sharing',
      'APA support included',
    ],
  },
];

const faqs = [
  {
    q: 'When is transfer pricing documentation required in Israel?',
    a: 'Israeli companies must prepare transfer pricing documentation when annual related party transactions exceed NIS 50 million in aggregate, or when specifically requested by the Israeli Tax Authority during an audit. However, contemporaneous documentation (prepared before filing tax returns) provides penalty protection even below this threshold.',
  },
  {
    q: "What is the arm's length principle?",
    a: "The arm's length principle requires that prices charged between related parties should be the same as prices charged between unrelated parties under comparable circumstances. This prevents profit shifting to low-tax jurisdictions and ensures each entity pays appropriate taxes based on value creation.",
  },
  {
    q: 'What are the penalties for transfer pricing non-compliance in Israel?',
    a: "Penalties can be severe: (1) 30% penalty on unpaid taxes for non-arm's length pricing, (2) criminal liability for intentional tax evasion (up to 7 years imprisonment), (3) denial of deductions for non-compliant intercompany charges, and (4) loss of penalty protection. Contemporaneous documentation provides safe harbor from penalties.",
  },
  {
    q: 'How long does a transfer pricing study take?',
    a: 'Typically 3-6 weeks depending on complexity. Simple single-transaction studies can be completed in 3-4 weeks, while complex multi-entity, multi-transaction studies may take 5-6 weeks. Timeline depends on information availability, number of jurisdictions, transaction types, and required benchmarking analysis.',
  },
  {
    q: 'What is Country-by-Country Reporting (CbCR)?',
    a: "CbCR is part of OECD BEPS Action 13, requiring multinational groups with annual consolidated revenue exceeding \u20AC750 million to file an annual report showing revenue, profits, taxes paid, and economic activity for each jurisdiction where they operate. This must be filed within 12 months of fiscal year-end.",
  },
  {
    q: 'Can transfer pricing documentation be prepared retroactively?',
    a: 'Yes, but it loses penalty protection benefits. "Contemporaneous documentation" prepared before tax return filing provides safe harbor from penalties. Retroactive documentation prepared during an audit can still help defend positions but doesn\'t provide the same penalty protection or shift burden of proof to tax authorities.',
  },
];

/* -------------------------------------------------------------------------- */

export default function TransferPricingPage() {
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
                  OECD Compliant
                </span>
                <span className="bg-amber-400 text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                  Israeli Tax Authority Approved
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">Transfer Pricing Studies</h1>
              <p className="text-lg text-white/80 mb-6">
                Comprehensive transfer pricing documentation for multinational companies operating in
                Israel and abroad. OECD-compliant studies ensuring arm&apos;s length principle
                compliance and tax authority acceptance.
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
                  href={company.calendly.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Speak with Expert
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-5">
              <h5 className="text-maroon font-bold mb-3">Transfer Pricing Study Facts</h5>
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

      {/* What is Transfer Pricing */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">What is Transfer Pricing?</h2>
            <p className="text-lg text-gray-600">
              Transfer pricing refers to the pricing of goods, services, and intangibles between
              related entities across borders. Proper documentation ensures compliance with OECD
              guidelines, Israeli tax legislation, and the arm&apos;s length principle -- preventing
              tax disputes and penalties.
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

      {/* Why it Matters */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Transfer Pricing Documentation Matters
            </h2>
            <p className="text-lg text-gray-600">
              Multinational companies face increasing scrutiny from tax authorities worldwide. Proper
              transfer pricing documentation protects against costly audits, penalties, and double
              taxation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <h4 className="text-xl font-bold">Risks of Non-Compliance</h4>
              </div>
              <ul className="space-y-2">
                {risksBenefits.risks.map((risk) => (
                  <li key={risk} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-red-500 mt-1">&#8226;</span>
                    {risk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="text-xl font-bold">Benefits of Compliance</h4>
              </div>
              <ul className="space-y-2">
                {risksBenefits.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-600 mt-1">&#8226;</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our TP Services */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Our Transfer Pricing Services
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive transfer pricing solutions tailored to your multinational structure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tpServices.map((svc) => (
              <div
                key={svc.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-maroon/10 flex items-center justify-center flex-shrink-0">
                    <svc.icon className="w-5 h-5 text-maroon" />
                  </div>
                  <h4 className="font-bold">{svc.title}</h4>
                </div>
                <p className="text-gray-600 text-sm mb-3">{svc.description}</p>
                <ul className="space-y-1">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-gray-400 mt-1">&#8226;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OECD & Israeli Compliance */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              OECD Guidelines & Israeli Tax Legislation
            </h2>
            <p className="text-lg text-gray-600">
              Our transfer pricing studies strictly adhere to international and local standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-maroon" />
                OECD Transfer Pricing Guidelines
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><strong>Chapter I-III:</strong> Arm&apos;s length principle and transfer pricing methods</li>
                <li><strong>Chapter V:</strong> Documentation (Master File, Local File, CbCR)</li>
                <li><strong>Chapter VI:</strong> Intangible property transactions</li>
                <li><strong>Chapter VII:</strong> Intra-group services</li>
                <li><strong>Chapter VIII:</strong> Cost contribution arrangements</li>
                <li><strong>BEPS Actions 8-10:</strong> Aligning transfer pricing with value creation</li>
                <li><strong>BEPS Action 13:</strong> Three-tiered documentation approach</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-maroon" />
                Israeli Transfer Pricing Legislation
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><strong>Income Tax Ordinance Section 85A:</strong> Arm&apos;s length principle</li>
                <li><strong>Transfer Pricing Circular 2/2006:</strong> Israeli TP documentation requirements</li>
                <li><strong>Circular 4/2018:</strong> BEPS implementation and CbCR</li>
                <li><strong>Safe Harbor Rules:</strong> Low-value-adding intra-group services</li>
                <li><strong>Penalty Protection:</strong> Contemporaneous documentation requirements</li>
                <li><strong>APA Program:</strong> Advance Pricing Agreement framework</li>
                <li><strong>Documentation Threshold:</strong> NIS 50 million in related party transactions</li>
              </ul>
            </div>
          </div>

          {/* Methods */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h4 className="font-bold mb-6">Transfer Pricing Methods We Apply</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tpMethods.map((method) => (
                <div key={method.title}>
                  <h5 className="font-bold text-sm flex items-center gap-2 mb-1">
                    <method.icon className="w-4 h-4 text-maroon" />
                    {method.title}
                  </h5>
                  <p className="text-gray-600 text-xs">{method.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Our Transfer Pricing Study Process
            </h2>
            <p className="text-lg text-gray-600">
              A systematic approach ensuring comprehensive documentation and compliance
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
      <section id="pricing" className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Transfer Pricing Study Pricing
            </h2>
            <p className="text-lg text-gray-600">
              Transparent pricing based on transaction complexity and entity structure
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
                  <ul className="space-y-2 mb-6 text-left">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={company.calendly.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full py-2.5 rounded-lg font-semibold transition-colors text-center ${
                      tier.popular
                        ? 'bg-maroon text-white hover:bg-maroon-dark'
                        : 'border border-maroon text-maroon hover:bg-maroon hover:text-white'
                    }`}
                  >
                    Schedule Consultation
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto mt-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-800">
                <strong>Annual Updates:</strong> We offer discounted annual update services
                (typically 40-60% of initial study cost) to keep your transfer pricing documentation
                current with minimal effort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Transfer Pricing FAQs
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gold">
            Ready to Ensure Transfer Pricing Compliance?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Protect your company from tax authority challenges with comprehensive OECD-compliant
            transfer pricing documentation. Schedule a consultation to discuss your specific needs.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={company.calendly.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Schedule Consultation
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
