import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Calendar,
  AlertTriangle,
  Shield,
  Gavel,
  CheckCircle2,
  CreditCard,
  Copyright,
  DollarSign,
  Ban,
  Clock,
  Lock,
  EyeOff,
  Handshake,
  CircleAlert,
  CalendarX2,
  Pencil,
  Puzzle,
  FileText,
  Users,
  MapPin,
  Phone,
  Mail,
  Scale,
} from 'lucide-react';
import { company } from '@/data/company';

export const metadata: Metadata = {
  title: 'Terms of Service | Bridgeland Advisors',
  description:
    'Terms of Service governing your use of the Bridgeland Advisors website and professional financial advisory services.',
};

export default function TermsOfServicePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="mb-3 font-heading text-4xl font-bold text-maroon md:text-5xl">
            Terms of Service
          </h1>
          <p className="mb-4 text-lg text-gray-600">
            These terms govern your use of our website and services. Please read them carefully
            before engaging our services.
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
                1. Acceptance of Terms
              </h2>
              <p className="mb-4 text-gray-700">
                By accessing or using the Bridgeland Advisors website and services, you agree to be
                bound by these Terms of Service and our Privacy Policy. If you do not agree to these
                terms, please do not use our services.
              </p>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                <h4 className="mb-1 flex items-center gap-2 font-semibold text-amber-800">
                  <AlertTriangle className="h-4 w-4" />
                  Important Notice
                </h4>
                <p className="text-sm text-amber-700">
                  These terms constitute a legally binding agreement between you and Bridgeland
                  Advisors. Professional services are governed by separate engagement letters.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                2. Services Overview
              </h2>
              <p className="mb-4 text-gray-700">
                Bridgeland Advisors provides professional financial advisory services including:
              </p>
              <ul className="mb-6 list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>409A Valuations:</strong> Independent equity valuations for tax compliance
                </li>
                <li>
                  <strong>Company Valuations:</strong> Business valuation for various purposes
                </li>
                <li>
                  <strong>Digital Asset Valuation:</strong> Fair value of tokens and other digital assets
                </li>
                <li>
                  <strong>Waterfall Analysis:</strong> Exit scenario modeling and analysis
                </li>
                <li>
                  <strong>Financial Consulting:</strong> Strategic advisory and planning services
                </li>
              </ul>

              <div>
                <h3 className="mb-3 text-lg font-semibold text-gray-900">Service Limitations:</h3>
                <ul className="list-disc space-y-1 pl-6 text-gray-700">
                  <li>
                    Services are provided subject to professional standards and regulatory
                    requirements
                  </li>
                  <li>
                    Specific service terms are detailed in individual engagement letters
                  </li>
                  <li>We reserve the right to decline engagements outside our expertise</li>
                  <li>
                    Services are provided to qualified businesses and individuals only
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                3. Professional Standards
              </h2>
              <p className="mb-4 text-gray-700">
                Our services are provided in accordance with:
              </p>

              <div className="mb-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 font-semibold text-gray-800">Professional Guidelines:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>AICPA valuation standards</li>
                    <li>IRS Section 409A requirements</li>
                    <li>IPEV valuation guidelines</li>
                    <li>ASC 820 fair value standards</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-gray-800">Ethical Standards:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Independence and objectivity</li>
                    <li>Professional competence</li>
                    <li>Confidentiality obligations</li>
                    <li>Due professional care</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <h4 className="mb-1 font-semibold text-gray-900">Professional Disclaimer:</h4>
                <p className="text-sm text-gray-700">
                  Our valuations and advice are professional opinions based on information provided
                  and market conditions at the time of analysis. Results may vary, and past
                  performance does not guarantee future outcomes.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                4. Client Responsibilities
              </h2>
              <p className="mb-4 text-gray-700">As our client, you agree to:</p>

              <div className="space-y-4">
                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Information Accuracy
                  </h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Provide complete and accurate information</li>
                    <li>Disclose all material facts and circumstances</li>
                    <li>Update us on significant changes during engagements</li>
                    <li>Maintain confidentiality of proprietary methodologies</li>
                  </ul>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
                    <CreditCard className="h-4 w-4 text-emerald-600" />
                    Payment Obligations
                  </h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Pay fees according to agreed terms</li>
                    <li>Provide payment information accurately</li>
                    <li>Notify us of billing disputes promptly</li>
                    <li>Cover reasonable collection costs if applicable</li>
                  </ul>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
                    <Shield className="h-4 w-4 text-emerald-600" />
                    Compliance Requirements
                  </h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Use services for lawful purposes only</li>
                    <li>Comply with applicable laws and regulations</li>
                    <li>Respect intellectual property rights</li>
                    <li>Follow engagement letter terms</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                5. Intellectual Property
              </h2>
              <p className="mb-4 text-gray-700">
                All intellectual property rights in our services, methodologies, and deliverables
                remain with Bridgeland Advisors, except as specifically licensed to you.
              </p>

              <div className="mb-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 font-semibold text-gray-800">Our Rights:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Proprietary valuation methodologies</li>
                    <li>Financial models and templates</li>
                    <li>Research and market data</li>
                    <li>Website content and design</li>
                    <li>Trade secrets and know-how</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-gray-800">Your License:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Use deliverables for intended purposes</li>
                    <li>Share reports with authorized parties</li>
                    <li>Rely on our work per engagement scope</li>
                    <li>Reference our work appropriately</li>
                    <li>Archive reports for your records</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                <h4 className="mb-1 flex items-center gap-2 font-semibold text-blue-800">
                  <Copyright className="h-4 w-4" />
                  Copyright Notice
                </h4>
                <p className="text-sm text-blue-700">
                  All content on this website is protected by copyright and other intellectual
                  property laws. Unauthorized reproduction or distribution is prohibited.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                6. Limitation of Liability
              </h2>
              <p className="mb-4 text-gray-700">
                To the maximum extent permitted by law, our liability is limited as follows:
              </p>

              <div className="space-y-4">
                <div className="border-l-4 border-amber-400 pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <DollarSign className="h-4 w-4 text-amber-600" />
                    Financial Limits
                  </h4>
                  <p className="text-gray-700">
                    Our total liability for any claim shall not exceed the fees paid for the specific
                    service giving rise to the claim.
                  </p>
                </div>

                <div className="border-l-4 border-amber-400 pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Ban className="h-4 w-4 text-amber-600" />
                    Excluded Damages
                  </h4>
                  <p className="mb-2 text-gray-700">We shall not be liable for:</p>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Indirect, consequential, or punitive damages</li>
                    <li>Lost profits or business opportunities</li>
                    <li>Market fluctuations or business risks</li>
                    <li>Third-party actions or decisions</li>
                  </ul>
                </div>

                <div className="border-l-4 border-amber-400 pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Clock className="h-4 w-4 text-amber-600" />
                    Time Limitations
                  </h4>
                  <p className="text-gray-700">
                    Claims must be brought within one (1) year of the completion of services or when
                    the claim should reasonably have been discovered.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                <h4 className="mb-1 flex items-center gap-2 font-semibold text-amber-800">
                  <Scale className="h-4 w-4" />
                  Important Legal Notice
                </h4>
                <p className="text-sm text-amber-700">
                  These limitations apply to the fullest extent permitted by applicable law. Some
                  jurisdictions may not allow certain limitations, in which case they may not apply
                  to you.
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                7. Confidentiality
              </h2>
              <p className="mb-4 text-gray-700">
                We maintain strict confidentiality regarding all client information and business
                details:
              </p>

              <div className="space-y-4">
                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
                    <Lock className="h-4 w-4 text-blue-600" />
                    Information Protection
                  </h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Treat all client information as confidential</li>
                    <li>Use information solely for service delivery</li>
                    <li>Implement appropriate security measures</li>
                    <li>Limit access to authorized personnel only</li>
                  </ul>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
                    <EyeOff className="h-4 w-4 text-blue-600" />
                    Non-Disclosure
                  </h4>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Will not disclose client information to third parties</li>
                    <li>Exception for legal requirements or client consent</li>
                    <li>Professional advisors bound by similar obligations</li>
                    <li>Confidentiality survives engagement termination</li>
                  </ul>
                </div>
              </div>

              <p className="mt-4 text-gray-700">
                Mutual confidentiality obligations are detailed in our engagement letters and
                non-disclosure agreements.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                8. Termination
              </h2>
              <p className="mb-4 text-gray-700">
                Either party may terminate our professional relationship:
              </p>

              <div className="space-y-4">
                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Handshake className="h-4 w-4 text-gray-500" />
                    By Mutual Agreement
                  </h4>
                  <p className="text-gray-700">
                    Services may be terminated by mutual consent at any time, subject to completion
                    of work in progress and payment of fees earned.
                  </p>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <CircleAlert className="h-4 w-4 text-gray-500" />
                    For Cause
                  </h4>
                  <p className="mb-2 text-gray-700">
                    Either party may terminate immediately for:
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-gray-700">
                    <li>Material breach of terms</li>
                    <li>Non-payment of fees</li>
                    <li>Unethical or illegal conduct</li>
                    <li>Circumstances affecting independence</li>
                  </ul>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <CalendarX2 className="h-4 w-4 text-gray-500" />
                    Notice Period
                  </h4>
                  <p className="text-gray-700">
                    Either party may terminate without cause with 30 days written notice, subject to
                    completion of work in progress.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-gray-50 p-4">
                <h4 className="mb-2 font-semibold text-gray-900">Post-Termination:</h4>
                <ul className="list-disc space-y-1 pl-5 text-gray-700">
                  <li>Confidentiality obligations continue</li>
                  <li>Payment due for services rendered</li>
                  <li>Return of confidential materials</li>
                  <li>Survival of applicable terms</li>
                </ul>
              </div>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                9. Governing Law and Disputes
              </h2>
              <p className="mb-4 text-gray-700">
                These terms and any disputes arising from them shall be governed by applicable law:
              </p>

              <div className="space-y-4">
                <div className="border-l-4 border-blue-400 pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Gavel className="h-4 w-4 text-maroon" />
                    Governing Law
                  </h4>
                  <p className="text-gray-700">
                    These terms are governed by the laws of Israel, without regard to conflict of law
                    principles.
                  </p>
                </div>

                <div className="border-l-4 border-blue-400 pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Users className="h-4 w-4 text-maroon" />
                    Dispute Resolution
                  </h4>
                  <p className="mb-2 text-gray-700">Disputes shall be resolved through:</p>
                  <ol className="list-decimal space-y-1 pl-5 text-gray-700">
                    <li>Good faith negotiations</li>
                    <li>Mediation if negotiations fail</li>
                    <li>Binding arbitration if mediation unsuccessful</li>
                    <li>Court proceedings as last resort</li>
                  </ol>
                </div>

                <div className="border-l-4 border-blue-400 pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <MapPin className="h-4 w-4 text-maroon" />
                    Jurisdiction
                  </h4>
                  <p className="text-gray-700">
                    Any legal proceedings shall be conducted in the courts of Israel, and you consent
                    to the exclusive jurisdiction of such courts.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 10 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                10. General Provisions
              </h2>

              <div className="space-y-4">
                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Pencil className="h-4 w-4 text-blue-600" />
                    Modifications
                  </h4>
                  <p className="text-gray-700">
                    We may update these terms from time to time. Continued use of our services
                    constitutes acceptance of updated terms.
                  </p>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Puzzle className="h-4 w-4 text-blue-600" />
                    Severability
                  </h4>
                  <p className="text-gray-700">
                    If any provision is found unenforceable, the remaining provisions shall remain in
                    full force and effect.
                  </p>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <FileText className="h-4 w-4 text-blue-600" />
                    Entire Agreement
                  </h4>
                  <p className="text-gray-700">
                    These terms, together with our Privacy Policy and any engagement letters,
                    constitute the entire agreement between the parties.
                  </p>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Ban className="h-4 w-4 text-blue-600" />
                    No Waiver
                  </h4>
                  <p className="text-gray-700">
                    Failure to enforce any provision does not constitute a waiver of our right to
                    enforce such provision in the future.
                  </p>
                </div>

                <div className="border-l-4 border-maroon pl-4">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-gray-800">
                    <Users className="h-4 w-4 text-blue-600" />
                    Assignment
                  </h4>
                  <p className="text-gray-700">
                    You may not assign these terms without our written consent. We may assign our
                    rights and obligations with reasonable notice.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 11 */}
            <div>
              <h2 className="mb-4 border-b-2 border-maroon pb-2 text-xl font-bold text-maroon">
                11. Contact Information
              </h2>
              <p className="mb-4 text-gray-700">
                For questions about these terms or our services, please contact us:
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
                        href="mailto:legal@bridgeland-advisors.com"
                        className="hover:text-maroon hover:underline"
                      >
                        legal@bridgeland-advisors.com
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
                      We&apos;ll respond to legal inquiries within 30 days
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Acknowledgment */}
            <div className="rounded-lg bg-maroon/5 p-6">
              <h3 className="mb-3 font-semibold text-maroon">Acknowledgment</h3>
              <p className="mb-4 text-gray-700">
                By using our website or engaging our services, you acknowledge that you have read,
                understood, and agree to be bound by these Terms of Service.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center rounded-lg border border-maroon px-4 py-2 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  View Privacy Policy
                </Link>
                <a
                  href={company.booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-maroon px-4 py-2 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  Contact Us
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center rounded-lg bg-maroon px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-maroon-dark"
                >
                  Return to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
