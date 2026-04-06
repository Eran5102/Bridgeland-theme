import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Calendar,
  Shield,
  Users,
  Gavel,
  Handshake,
  Eye,
  Pencil,
  Trash2,
  Ban,
  Lock,
  MapPin,
  Phone,
  Mail,
  Globe,
  AlertTriangle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Bridgeland Advisors',
  description:
    'Your privacy is important to us. This policy explains how Bridgeland Advisors collects, uses, and protects your information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="mb-3 font-heading text-4xl font-bold text-maroon md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mb-4 text-lg text-gray-600">
            Your privacy is important to us. This policy explains how we collect, use, and protect
            your information.
          </p>
          <p className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            Last updated: April 6, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4">
          <div className="space-y-12">
            {/* Section 1 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                1. Information We Collect
              </h2>
              <p className="mb-4 text-gray-700">
                We collect information you provide directly to us, such as when you:
              </p>
              <ul className="mb-6 list-disc space-y-1 pl-6 text-gray-700">
                <li>Fill out contact forms or request consultations</li>
                <li>Engage our valuation or advisory services</li>
                <li>Subscribe to our newsletter or communications</li>
                <li>Use our online calculators or tools</li>
                <li>Communicate with us via email, phone, or chat</li>
              </ul>

              <h3 className="mb-3 mt-6 text-lg font-semibold text-gray-900">
                Types of Information:
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 font-semibold text-gray-800">Personal Information:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Name and contact details</li>
                    <li>Company information</li>
                    <li>Professional title and role</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-gray-800">Business Information:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Financial data (for valuations)</li>
                    <li>Corporate structure details</li>
                    <li>Business projections</li>
                    <li>Funding and investment information</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                2. How We Use Your Information
              </h2>
              <p className="mb-4 text-gray-700">We use the information we collect to:</p>
              <ul className="mb-6 list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Provide Services:</strong> Deliver valuation, advisory, and consulting
                  services
                </li>
                <li>
                  <strong>Communication:</strong> Respond to inquiries and provide customer support
                </li>
                <li>
                  <strong>Business Development:</strong> Improve our services and develop new
                  offerings
                </li>
                <li>
                  <strong>Legal Compliance:</strong> Meet regulatory requirements and professional
                  standards
                </li>
                <li>
                  <strong>Marketing:</strong> Send relevant information about our services (with your
                  consent)
                </li>
              </ul>

              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                <h4 className="mb-1 flex items-center gap-2 font-semibold text-blue-800">
                  <Shield className="h-4 w-4" />
                  Confidentiality Commitment
                </h4>
                <p className="text-sm text-blue-700">
                  All business and financial information shared for valuation purposes is treated
                  with strict confidentiality and used solely for the purpose of providing our
                  professional services.
                </p>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                3. Information Sharing and Disclosure
              </h2>
              <p className="mb-4 text-gray-700">
                We do not sell, trade, or otherwise transfer your personal information to third
                parties except in the following circumstances:
              </p>

              <div className="space-y-4">
                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Users className="h-4 w-4 text-maroon" />
                    Service Providers
                  </h4>
                  <p className="mb-2 text-gray-700">
                    We may share information with trusted third-party service providers who assist in
                    our operations, such as:
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Technology providers for our website and systems</li>
                    <li>
                      Professional services firms (legal, accounting) when necessary
                    </li>
                    <li>Communication platforms for client interactions</li>
                  </ul>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Gavel className="h-4 w-4 text-maroon" />
                    Legal Requirements
                  </h4>
                  <p className="mb-2 text-gray-700">
                    We may disclose information when required by law or to:
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Comply with legal processes or government requests</li>
                    <li>Protect our rights, property, or safety</li>
                    <li>Prevent fraud or security issues</li>
                  </ul>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Handshake className="h-4 w-4 text-maroon" />
                    Business Transfers
                  </h4>
                  <p className="text-gray-700">
                    In the event of a merger, acquisition, or sale of assets, your information may be
                    transferred as part of the transaction, subject to equivalent privacy
                    protections.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                4. Data Security
              </h2>
              <p className="mb-4 text-gray-700">
                We implement appropriate technical and organizational measures to protect your
                information:
              </p>

              <div className="mb-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 font-semibold text-gray-800">Technical Safeguards:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>SSL encryption for data transmission</li>
                    <li>Secure servers and databases</li>
                    <li>Regular security updates and monitoring</li>
                    <li>Access controls and authentication</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-gray-800">Organizational Measures:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Staff training on data protection</li>
                    <li>Limited access on need-to-know basis</li>
                    <li>Regular security audits and assessments</li>
                    <li>Incident response procedures</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                <h4 className="mb-1 flex items-center gap-2 font-semibold text-amber-800">
                  <AlertTriangle className="h-4 w-4" />
                  Security Notice
                </h4>
                <p className="text-sm text-amber-700">
                  While we strive to protect your information, no method of transmission over the
                  internet is 100% secure. We cannot guarantee absolute security but are committed to
                  protecting your data using industry best practices.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                5. Your Rights and Choices
              </h2>
              <p className="mb-4 text-gray-700">
                You have the following rights regarding your personal information:
              </p>

              <div className="mb-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-gray-200 p-4 transition-shadow hover:shadow-md">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-maroon">
                    <Eye className="h-4 w-4" />
                    Access
                  </h4>
                  <p className="text-sm text-gray-600">
                    Request access to your personal information and how we use it
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 p-4 transition-shadow hover:shadow-md">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-maroon">
                    <Pencil className="h-4 w-4" />
                    Correction
                  </h4>
                  <p className="text-sm text-gray-600">
                    Request correction of inaccurate or incomplete information
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 p-4 transition-shadow hover:shadow-md">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-maroon">
                    <Trash2 className="h-4 w-4" />
                    Deletion
                  </h4>
                  <p className="text-sm text-gray-600">
                    Request deletion of your personal information (subject to legal requirements)
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 p-4 transition-shadow hover:shadow-md">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-maroon">
                    <Ban className="h-4 w-4" />
                    Opt-out
                  </h4>
                  <p className="text-sm text-gray-600">
                    Unsubscribe from marketing communications at any time
                  </p>
                </div>
              </div>
              <p className="text-gray-700">
                To exercise these rights, please contact us using the information provided below.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                6. Cookies and Tracking
              </h2>
              <p className="mb-4 text-gray-700">
                Our website uses cookies and similar technologies to:
              </p>
              <ul className="mb-6 list-disc space-y-1 pl-6 text-gray-700">
                <li>Improve website functionality and user experience</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Remember your preferences and settings</li>
                <li>Provide relevant content and advertisements</li>
              </ul>

              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Types of Cookies We Use:
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="px-4 py-2 font-semibold text-gray-700">Type</th>
                      <th className="px-4 py-2 font-semibold text-gray-700">Purpose</th>
                      <th className="px-4 py-2 font-semibold text-gray-700">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="px-4 py-2">Essential</td>
                      <td className="px-4 py-2">Website functionality</td>
                      <td className="px-4 py-2">Session</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-4 py-2">Analytics</td>
                      <td className="px-4 py-2">Usage statistics</td>
                      <td className="px-4 py-2">2 years</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-4 py-2">Preferences</td>
                      <td className="px-4 py-2">User settings</td>
                      <td className="px-4 py-2">1 year</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2">Marketing</td>
                      <td className="px-4 py-2">Relevant content</td>
                      <td className="px-4 py-2">6 months</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-gray-700">
                You can control cookies through your browser settings, but disabling certain cookies
                may affect website functionality.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                7. International Data Transfers
              </h2>
              <p className="mb-4 text-gray-700">
                As we serve clients globally, your information may be transferred to and processed in
                countries other than your own. We ensure that:
              </p>
              <ul className="list-disc space-y-1 pl-6 text-gray-700">
                <li>Adequate data protection measures are in place</li>
                <li>Transfers comply with applicable data protection laws</li>
                <li>Appropriate safeguards protect your information</li>
                <li>Recipients are bound by privacy obligations</li>
              </ul>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                8. Data Retention
              </h2>
              <p className="mb-4 text-gray-700">
                We retain your information for as long as necessary to:
              </p>
              <ul className="mb-6 list-disc space-y-1 pl-6 text-gray-700">
                <li>Provide our services and maintain client relationships</li>
                <li>Comply with legal and regulatory requirements</li>
                <li>Resolve disputes and enforce agreements</li>
                <li>Maintain professional records and documentation</li>
              </ul>

              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Typical Retention Periods:
              </h3>
              <ul className="list-disc space-y-1 pl-6 text-gray-700">
                <li>
                  <strong>Client Files:</strong> 7-10 years after engagement completion
                </li>
                <li>
                  <strong>Marketing Data:</strong> Until you opt out or 3 years of inactivity
                </li>
                <li>
                  <strong>Website Analytics:</strong> 26 months
                </li>
                <li>
                  <strong>Support Communications:</strong> 3 years
                </li>
              </ul>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                9. Changes to This Policy
              </h2>
              <p className="mb-4 text-gray-700">
                We may update this privacy policy from time to time. When we do:
              </p>
              <ul className="list-disc space-y-1 pl-6 text-gray-700">
                <li>We&apos;ll post the updated policy on our website</li>
                <li>We&apos;ll update the &quot;Last updated&quot; date</li>
                <li>
                  For significant changes, we&apos;ll notify you via email or website notice
                </li>
                <li>
                  Your continued use of our services constitutes acceptance of the updated policy
                </li>
              </ul>
            </div>

            {/* Section 10 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                10. Contact Us
              </h2>
              <p className="mb-4 text-gray-700">
                If you have questions, concerns, or requests regarding this privacy policy or our
                data practices, please contact us:
              </p>

              <div className="rounded-lg bg-gray-50 p-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-2 font-semibold text-gray-900">Bridgeland Advisors</h4>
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
                        href="mailto:privacy@bridgeland-advisors.com"
                        className="hover:text-maroon hover:underline"
                      >
                        privacy@bridgeland-advisors.com
                      </a>
                    </p>
                    <p className="mb-3 flex items-center gap-2 text-gray-700">
                      <Mail className="h-4 w-4 text-maroon" />
                      <a
                        href="mailto:eran@bridgeland-advisors.com"
                        className="hover:text-maroon hover:underline"
                      >
                        eran@bridgeland-advisors.com
                      </a>
                    </p>
                    <p className="text-sm text-gray-500">
                      We&apos;ll respond to privacy inquiries within 30 days
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-lg bg-maroon/5 p-6">
              <h3 className="mb-3 font-semibold text-maroon">Quick Actions</h3>
              <div className="flex flex-wrap gap-2">
                <a
                  href="mailto:privacy@bridgeland-advisors.com?subject=Data Access Request"
                  className="inline-flex items-center rounded-lg border border-maroon px-4 py-2 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  Request My Data
                </a>
                <a
                  href="mailto:privacy@bridgeland-advisors.com?subject=Data Correction Request"
                  className="inline-flex items-center rounded-lg border border-maroon px-4 py-2 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  Correct My Information
                </a>
                <a
                  href="mailto:privacy@bridgeland-advisors.com?subject=Unsubscribe Request"
                  className="inline-flex items-center rounded-lg border border-maroon px-4 py-2 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  Unsubscribe
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
