import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Target,
  Eye,
  Briefcase,
  Scale,
  BarChart3,
  GraduationCap,
  Award,
  Globe,
  Gavel,
  Handshake,
  TrendingUp,
  Table2,
  Rocket,
  Coins,
  PieChart,
  Clock,
  DollarSign,
  Shield,
  Users,
  BadgeCheck,
  Laptop,
  HeartPulse,
  Dna,
  CheckCircle,
  Star,
  MapPin,
  Phone,
  Mail,
  CalendarDays,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { company } from '@/data/company';

export function generateMetadata(): Metadata {
  return {
    title: 'About Bridgeland Advisors',
    description:
      'Independent valuations for startups, growth companies and digital asset holders: 409A, company valuations, and digital asset and crypto valuation. 15+ years of investment banking, corporate law, and strategic advisory experience.',
  };
}

/* -------------------------------------------------------------------------- */

const companyOverview = [
  { label: 'Founded:', value: '2018' },
  { label: 'Headquarters:', value: 'Even Yehuda, Israel' },
  { label: 'Valuations:', value: '500+ Completed' },
  { label: 'Assets Valued:', value: '$2B+' },
  { label: 'Industries:', value: 'Tech, Healthcare, Bio' },
];

const professionalBackground = [
  {
    icon: Briefcase,
    title: 'Investment Banking & Corporate Finance',
    description:
      'Extensive experience in investment banking with major firms, specializing in middle-market transactions, capital structure optimization, and strategic advisory for growth-stage companies across technology, healthcare, and life sciences sectors.',
  },
  {
    icon: Scale,
    title: 'Corporate Law & Securities',
    description:
      'Corporate law background focusing on securities regulations, venture capital financings, M&A transactions, and compliance matters. Deep understanding of regulatory frameworks governing startup equity structures and valuations.',
  },
  {
    icon: BarChart3,
    title: 'Strategic Advisory & Valuation',
    description:
      'Specialized expertise in business valuation, 409A compliance, digital asset valuation, and strategic advisory. Past engagements include supporting companies through capital raises, strategic exits, and compliance objectives.',
  },
];

const credentials = [
  {
    icon: GraduationCap,
    title: 'Advanced Finance & Law Education',
    description:
      'Comprehensive academic background in corporate finance, securities law, and business valuation methodologies',
  },
  {
    icon: BadgeCheck,
    title: 'Professional Certifications',
    description:
      'Certified in business valuation standards, 409A compliance, and financial modeling best practices',
  },
  {
    icon: Award,
    title: 'Industry Recognition',
    description:
      'Recognized expert in venture capital finance and startup valuation methodologies',
  },
  {
    icon: Globe,
    title: 'International Expertise',
    description:
      'Cross-border transaction experience with understanding of global market dynamics',
  },
];

const expertiseAreas = [
  { icon: Gavel, label: '409A Valuation & Compliance' },
  { icon: Handshake, label: 'M&A Transactions & Due Diligence' },
  { icon: TrendingUp, label: 'Venture Capital Finance' },
  { icon: Table2, label: 'Cap Table Design & Management' },
  { icon: Scale, label: 'Corporate Law & Securities' },
  { icon: Rocket, label: 'Strategic Planning & Growth' },
  { icon: Coins, label: 'Digital Asset & Crypto Valuation' },
  { icon: PieChart, label: 'Financial Modeling & Analysis' },
];

const whyChooseUs = [
  {
    icon: GraduationCap,
    iconColor: 'text-green-600 bg-green-100',
    title: 'Deep Expertise',
    description:
      'Cross-disciplinary background combining investment banking, corporate law, and strategic advisory with 15+ years of hands-on experience.',
  },
  {
    icon: Clock,
    iconColor: 'text-maroon bg-maroon/10',
    title: 'Fast Turnaround',
    description:
      'Guaranteed 14-day turnaround for 409A valuations with most deliveries completed ahead of schedule without compromising quality.',
  },
  {
    icon: DollarSign,
    iconColor: 'text-amber-600 bg-amber-100',
    title: 'Fair Pricing',
    description:
      'Transparent, competitive pricing without hidden fees. We price ourselves fairly and reasonably to deliver exceptional value.',
  },
  {
    icon: Shield,
    iconColor: 'text-blue-600 bg-blue-100',
    title: 'Audit Defense',
    description:
      'Comprehensive audit defense included with all valuations at no additional cost. We stand behind our work with full support.',
  },
  {
    icon: Users,
    iconColor: 'text-green-600 bg-green-100',
    title: 'Client Focused',
    description:
      'Personalized service with direct access to senior expertise. We prioritize high customer satisfaction and long-term relationships.',
  },
  {
    icon: BadgeCheck,
    iconColor: 'text-maroon bg-maroon/10',
    title: 'Standards Compliance',
    description:
      'All work performed following AICPA and IPEV guidelines ensuring professional standards and regulatory compliance.',
  },
];

const industries = [
  {
    icon: Laptop,
    title: 'Technology',
    description: 'SaaS platforms, fintech, cybersecurity, AI/ML, and enterprise software companies.',
    items: [
      'B2B Software Platforms',
      'Fintech & Payments',
      'Cybersecurity Solutions',
      'AI & Machine Learning',
    ],
  },
  {
    icon: HeartPulse,
    title: 'Healthcare',
    description: 'Digital health, telemedicine, healthcare IT, and medical device companies.',
    items: [
      'Digital Health Platforms',
      'Telemedicine Solutions',
      'Healthcare IT Systems',
      'Medical Devices',
    ],
  },
  {
    icon: Dna,
    title: 'Life Sciences',
    description: 'Biotech, pharmaceuticals, diagnostics, and research & development companies.',
    items: [
      'Biotechnology Companies',
      'Pharmaceutical Development',
      'Diagnostic Solutions',
      'Research Platforms',
    ],
  },
];

const testimonials = [
  {
    quote:
      'I highly recommend Bridgeland Advisors for their exceptional service in constructing a 409A valuation for our company. They demonstrated utmost professionalism and efficiency throughout the process.',
    author: 'Boaz Fraiman',
    role: 'Startup Founder',
  },
  {
    quote:
      'An absolute gem! Eran is a true expert in the field of VC finance and cap tables. He is an excellent communicator and an outstanding teacher.',
    author: 'David Cooper',
    role: 'Investment Professional',
  },
];

/* -------------------------------------------------------------------------- */

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            <div className="lg:col-span-2">
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Bridgeland Advisors</h1>
              <p className="text-lg text-gray-600 mb-6">
                Bridgeland Advisors provides independent valuations for startups, growth companies and
                digital asset holders, from 409A and company valuations to digital asset and crypto
                valuation. We bring 15+ years of investment banking, corporate law, and strategic
                advisory experience to every engagement.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#eran"
                  className="inline-flex items-center gap-2 bg-maroon text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-maroon-dark transition-colors"
                >
                  <Users className="w-5 h-5" />
                  Meet Eran
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border-2 border-maroon text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-maroon hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-5">
              <h5 className="text-maroon font-bold mb-3">Company Overview</h5>
              <div className="space-y-2">
                {companyOverview.map((item) => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-maroon" />
                </div>
                <h3 className="text-xl font-bold">Our Mission</h3>
              </div>
              <p className="text-gray-600">
                To provide expert financial advisory services that empower early-stage companies to
                make informed decisions with valuations that stand up to auditors, investors and tax
                authorities, and achieve their strategic growth objectives with confidence and
                precision.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-maroon" />
                </div>
                <h3 className="text-xl font-bold">Our Vision</h3>
              </div>
              <p className="text-gray-600">
                To be widely respected and recognized as a leading independent valuation and
                financial advisory firm, known for exceptional service, technical expertise, and
                unwavering commitment to client success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Eran Ben-Avi Section */}
      <section id="eran" className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
            {/* Sidebar */}
            <div className="text-center">
              <div className="w-48 h-48 rounded-full bg-maroon/10 border-3 border-maroon flex items-center justify-center mx-auto mb-4">
                <Users className="w-16 h-16 text-maroon" />
              </div>
              <h4 className="text-xl font-bold mb-1">Eran Ben-Avi</h4>
              <p className="text-gray-600 mb-3">Managing Partner & Founder</p>
              <a
                href={company.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-maroon text-maroon text-sm font-semibold px-4 py-2 rounded-lg hover:bg-maroon hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <h3 className="text-2xl font-bold mb-4">
                Leading Financial Advisory with 15+ Years Experience
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Eran Ben-Avi brings over 15 years of comprehensive experience in investment banking,
                corporate law, corporate finance, strategy, M&A, and private placements to help
                companies navigate complex financial decisions with precision and expertise.
              </p>
              <p className="text-gray-600 mb-6">
                Eran is also the founder of{' '}
                <a
                  href={company.value8.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-maroon hover:underline"
                >
                  Value8
                </a>
                , an equity management platform with a free cap table for founders.
              </p>

              {/* Professional Background */}
              <div className="mb-8">
                <h5 className="text-lg font-bold mb-4">Professional Background</h5>
                <div className="space-y-3">
                  {professionalBackground.map((bg) => (
                    <div key={bg.title} className="bg-white rounded-lg p-4 shadow-sm">
                      <h6 className="text-maroon font-semibold flex items-center gap-2 mb-1">
                        <bg.icon className="w-4 h-4" />
                        {bg.title}
                      </h6>
                      <p className="text-gray-600 text-sm">{bg.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Credentials */}
              <div className="mb-8">
                <h5 className="text-lg font-bold mb-4">Education & Professional Credentials</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {credentials.map((cred) => (
                    <div key={cred.title} className="flex items-start gap-3">
                      <cred.icon className="w-5 h-5 text-maroon flex-shrink-0 mt-0.5" />
                      <div>
                        <h6 className="font-semibold text-sm">{cred.title}</h6>
                        <p className="text-gray-600 text-xs">{cred.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Expertise */}
              <div className="mb-8">
                <h5 className="text-lg font-bold mb-4">Core Areas of Expertise</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {expertiseAreas.map((area) => (
                    <div
                      key={area.label}
                      className="flex items-center gap-2 hover:translate-x-1 transition-transform"
                    >
                      <area.icon className="w-4 h-4 text-maroon flex-shrink-0" />
                      <span className="text-sm">{area.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="mb-8">
                <h5 className="text-lg font-bold mb-4">Direct Contact Information</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-maroon" />
                    <div>
                      <div className="text-xs text-gray-500">Email</div>
                      <a
                        href={`mailto:${company.email.primary}`}
                        className="text-sm hover:text-maroon transition-colors"
                      >
                        {company.email.primary}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-maroon" />
                    <div>
                      <div className="text-xs text-gray-500">Direct Line</div>
                      <a
                        href={company.phone.il.href}
                        className="text-sm hover:text-maroon transition-colors"
                      >
                        {company.phone.il.display}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-maroon" />
                    <div>
                      <div className="text-xs text-gray-500">WhatsApp</div>
                      <a
                        href={company.whatsapp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm hover:text-maroon transition-colors"
                      >
                        Business Chat
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-maroon" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    <div>
                      <div className="text-xs text-gray-500">LinkedIn</div>
                      <a
                        href={company.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm hover:text-maroon transition-colors"
                      >
                        Professional Profile
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Philosophy */}
              <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-maroon">
                <h6 className="text-maroon font-semibold mb-2">Professional Philosophy</h6>
                <p className="text-gray-600 italic text-sm">
                  &quot;Consulting is more than just giving advice, it is about giving the right
                  advice at the right time. We believe in providing strategic guidance that combines
                  deep technical expertise with practical business insight, helping our clients
                  navigate complex financial decisions with confidence and achieve sustainable growth.
                  Every engagement is an opportunity to deliver exceptional value and build lasting
                  partnerships based on trust, integrity, and results.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Why Choose Bridgeland Advisors
            </h2>
            <p className="text-lg text-gray-600">
              What sets us apart in the financial advisory landscape
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((adv) => (
              <div
                key={adv.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${adv.iconColor}`}
                >
                  <adv.icon className="w-6 h-6" />
                </div>
                <h5 className="text-lg font-bold mb-2">{adv.title}</h5>
                <p className="text-gray-600 text-sm">{adv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Industries We Serve</h2>
            <p className="text-lg text-gray-600">
              Specialized expertise across technology, healthcare, and innovation sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {industries.map((ind) => (
              <div
                key={ind.title}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
              >
                <div className="w-14 h-14 rounded-full bg-maroon/10 flex items-center justify-center mx-auto mb-4">
                  <ind.icon className="w-6 h-6 text-maroon" />
                </div>
                <h5 className="text-lg font-bold mb-2">{ind.title}</h5>
                <p className="text-gray-600 text-sm mb-4">{ind.description}</p>
                <ul className="space-y-1 text-left">
                  {ind.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">What Our Clients Say</h2>
            <p className="text-lg text-gray-600">
              Trusted by founders and executives worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
              >
                <div className="flex gap-1 text-amber-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-4 italic">
                  &quot;{t.quote}&quot;
                </blockquote>
                <div className="text-sm">
                  <strong>{t.author}</strong>, {t.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Information */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Our Office</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-maroon flex-shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-semibold">Address</h6>
                    <p className="text-gray-600 text-sm">
                      {company.address.street}
                      <br />
                      {company.address.city}, {company.address.country}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-maroon" />
                  <div>
                    <h6 className="font-semibold">Phone</h6>
                    <a
                      href={company.phone.il.href}
                      className="text-gray-600 text-sm hover:text-maroon"
                    >
                      {company.phone.il.display}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-maroon" />
                  <div>
                    <h6 className="font-semibold">Email</h6>
                    <a
                      href={`mailto:${company.email.primary}`}
                      className="text-gray-600 text-sm hover:text-maroon"
                    >
                      {company.email.primary}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-maroon flex-shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-semibold">Business Hours</h6>
                    <div className="text-gray-600 text-sm">
                      <div>Sunday - Thursday: 9:00 AM - 6:00 PM (GMT+3)</div>
                      <div>Friday: 9:00 AM - 2:00 PM (GMT+3)</div>
                      <div>Saturday: Closed</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-2xl font-bold mb-6">Get in Touch</h4>
              <div className="space-y-3">
                <a
                  href={company.booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-maroon text-white py-3 rounded-lg font-semibold hover:bg-maroon-dark transition-colors w-full"
                >
                  <CalendarDays className="w-5 h-5" />
                  Schedule Consultation
                </a>
                <a
                  href={company.phone.il.href}
                  className="flex items-center justify-center gap-2 border-2 border-maroon text-maroon py-3 rounded-lg font-semibold hover:bg-maroon hover:text-white transition-colors w-full"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
                <a
                  href={company.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors w-full"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Chat
                </a>
                <a
                  href={company.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border-2 border-gray-400 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors w-full"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  Connect on LinkedIn
                </a>
              </div>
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gold">Ready to Work Together?</h2>
          <p className="text-lg text-white/80 mb-8">
            Let&apos;s discuss how we can help your company achieve its financial and strategic
            objectives.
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
              href={`mailto:${company.email.primary}?subject=About Inquiry`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Eran
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <Handshake className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">Trusted Partner</div>
            </div>
            <div className="text-center">
              <Award className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">Expert Service</div>
            </div>
            <div className="text-center">
              <Clock className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">Fast Response</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
