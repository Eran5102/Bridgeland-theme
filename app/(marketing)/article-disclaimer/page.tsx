import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  BookOpen,
  Shield,
  Phone,
  Mail,
  MapPin,
  Scale,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import { company } from '@/data/company';

export const metadata: Metadata = {
  title: 'Article Disclaimer | Bridgeland Advisors',
  description:
    'Educational content disclaimer for Bridgeland Advisors articles and resources. Important information about the use of our published content.',
};

export default function ArticleDisclaimerPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="mb-3 font-heading text-4xl font-bold text-maroon md:text-5xl">
            Article Disclaimer
          </h1>
          <p className="mb-4 text-lg text-gray-600">
            Important information about the nature of our published content and educational
            resources.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4">
          <div className="space-y-10">
            {/* Primary Disclaimer Notice */}
            <div className="rounded-lg border-2 border-amber-300 bg-amber-50 p-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-amber-800">
                <AlertTriangle className="h-5 w-5" />
                Educational Content Notice
              </h2>
              <p className="mb-3 text-gray-700">
                This article is provided for{' '}
                <strong>educational and informational purposes only</strong>. The examples,
                statistics, and case studies presented may be illustrative or hypothetical and should
                not be relied upon for making business or investment decisions.
              </p>
              <p className="text-gray-700">
                <strong>Important:</strong> For accurate, current regulatory information and
                professional valuation services tailored to your specific situation, please{' '}
                <a href={company.booking.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-maroon hover:underline">
                  contact our team directly
                </a>
                .
              </p>
            </div>

            {/* General Disclaimer */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                General Disclaimer
              </h2>
              <p className="mb-4 text-gray-700">
                All articles, blog posts, guides, and resources published on the Bridgeland Advisors
                website are intended solely for general educational and informational purposes. The
                content is designed to provide an overview of valuation concepts, financial advisory
                topics, and related subjects.
              </p>
              <p className="text-gray-700">
                While we strive to ensure that the information presented is accurate and up to date,
                we make no representations or warranties of any kind, express or implied, about the
                completeness, accuracy, reliability, suitability, or availability of the information
                contained in our articles.
              </p>
            </div>

            {/* Not Professional Advice */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                Not Professional Advice
              </h2>
              <div className="mb-4 space-y-3">
                <p className="text-gray-700">
                  The content published on our website does <strong>not</strong> constitute:
                </p>
                <ul className="list-disc space-y-2 pl-6 text-gray-700">
                  <li>Professional financial, investment, or valuation advice</li>
                  <li>Legal, tax, or accounting advice</li>
                  <li>A recommendation or solicitation to buy, sell, or hold any securities</li>
                  <li>An offer to provide specific professional services</li>
                  <li>
                    A substitute for consultation with qualified professional advisors
                  </li>
                </ul>
              </div>
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="flex items-start gap-2 text-sm text-gray-700">
                  <Shield className="mt-0.5 h-4 w-4 flex-shrink-0 text-maroon" />
                  <span>
                    You should always seek the advice of qualified professionals regarding your
                    specific business, financial, or legal situation before making any decisions
                    based on information found in our articles.
                  </span>
                </p>
              </div>
            </div>

            {/* Illustrative Examples */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                Illustrative and Hypothetical Examples
              </h2>
              <p className="mb-4 text-gray-700">
                Many of our articles include examples, case studies, data points, and scenarios for
                illustrative purposes. These may be:
              </p>
              <ul className="mb-4 list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Hypothetical:</strong> Created to demonstrate concepts and methodologies
                </li>
                <li>
                  <strong>Simplified:</strong> Condensed for educational clarity and may not reflect
                  real-world complexity
                </li>
                <li>
                  <strong>Historical:</strong> Based on past data that may not reflect current
                  conditions
                </li>
                <li>
                  <strong>Generalized:</strong> Not tailored to any specific company, industry, or
                  situation
                </li>
              </ul>
              <p className="text-gray-700">
                Actual valuations, financial analyses, and professional advisory services involve
                significantly more detailed analysis, consideration of company-specific factors, and
                professional judgment than can be conveyed in educational articles.
              </p>
            </div>

            {/* No Guarantees */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                No Guarantees
              </h2>
              <p className="mb-4 text-gray-700">
                Bridgeland Advisors makes no guarantees regarding:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  The accuracy, completeness, or timeliness of information presented in any article
                </li>
                <li>
                  Outcomes or results that may be achieved by applying concepts discussed in our
                  content
                </li>
                <li>
                  The applicability of general information to your specific circumstances
                </li>
                <li>
                  The continued validity of regulatory information, which may change over time
                </li>
              </ul>
            </div>

            {/* Third-Party Information */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                Third-Party Information
              </h2>
              <p className="text-gray-700">
                Our articles may reference data, statistics, or information from third-party sources.
                We make reasonable efforts to use reliable sources, but we do not independently
                verify all third-party information and cannot guarantee its accuracy. Links to
                third-party websites are provided for convenience and do not imply endorsement.
              </p>
            </div>

            {/* Professional Services */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                Professional Services
              </h2>
              <p className="mb-4 text-gray-700">
                For professional valuation, financial advisory, or consulting services tailored to
                your specific needs, Bridgeland Advisors is available to provide:
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2 rounded-lg border border-gray-200 p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                  <span className="text-sm text-gray-700">409A Valuations</span>
                </div>
                <div className="flex items-start gap-2 rounded-lg border border-gray-200 p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                  <span className="text-sm text-gray-700">Company Valuations</span>
                </div>
                <div className="flex items-start gap-2 rounded-lg border border-gray-200 p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                  <span className="text-sm text-gray-700">Capital Raising Advisory</span>
                </div>
                <div className="flex items-start gap-2 rounded-lg border border-gray-200 p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                  <span className="text-sm text-gray-700">Financial Consulting</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="rounded-lg bg-gray-50 p-6">
              <h3 className="mb-3 font-semibold text-gray-900">
                Questions About Our Content?
              </h3>
              <p className="mb-4 text-gray-700">
                If you have questions about any article, need clarification, or would like to discuss
                how the concepts apply to your specific situation, please contact us:
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-2 flex items-start gap-2 text-gray-700">
                    <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-maroon" />
                    <span>
                      19 Ner Halayla St.
                      <br />
                      Even Yehuda, Israel
                    </span>
                  </p>
                  <p className="flex items-center gap-2 text-gray-700">
                    <Phone className="h-4 w-4 text-maroon" />
                    <a
                      href="tel:+972-50-6842937"
                      className="hover:text-maroon hover:underline"
                    >
                      +972-50-6842937
                    </a>
                  </p>
                </div>
                <div>
                  <p className="mb-2 flex items-center gap-2 text-gray-700">
                    <Mail className="h-4 w-4 text-maroon" />
                    <a
                      href="mailto:eran@bridgeland-advisors.com"
                      className="hover:text-maroon hover:underline"
                    >
                      eran@bridgeland-advisors.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Related Links */}
            <div className="rounded-lg bg-maroon/5 p-6">
              <h3 className="mb-3 font-semibold text-maroon">Related Policies</h3>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center rounded-lg border border-maroon px-4 py-2 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-of-service"
                  className="inline-flex items-center rounded-lg border border-maroon px-4 py-2 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  Terms of Service
                </Link>
                <a
                  href={company.booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg bg-maroon px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-maroon-dark"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
