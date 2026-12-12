import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Calculator,
  Phone,
  Rocket,
  ClipboardList,
  TrendingUp,
  AlertTriangle,
  Gavel,
  Building2,
  CalendarCheck,
} from 'lucide-react';
import VCMethodCalculator from '@/components/forms/VCMethodCalculator';
import ScorecardCalculator from '@/components/forms/ScorecardCalculator';
import DCFCalculator from '@/components/forms/DCFCalculator';
import { company } from '@/data/company';

export const metadata: Metadata = {
  title: 'Interactive Valuation Calculators | Bridgeland Advisors',
  description:
    'Professional-grade financial calculators for startup valuation, investment analysis, and strategic planning. VC Method, Scorecard, and DCF calculators with instant results.',
};

export default function CalculatorsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-12">
            {/* Hero Content */}
            <div className="flex-1">
              <h1 className="mb-4 font-heading text-4xl font-bold text-gray-900 md:text-5xl">
                Interactive Valuation Calculators
              </h1>
              <p className="mb-6 text-lg text-gray-600">
                Professional-grade financial calculators for startup valuation, investment analysis,
                and strategic planning. Get instant estimates using industry-standard methodologies.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#calculators"
                  className="inline-flex items-center rounded-lg bg-maroon px-6 py-3 text-lg font-semibold text-white shadow-md transition-colors hover:bg-maroon-dark"
                >
                  <Calculator className="mr-2 h-5 w-5" />
                  Start Calculating
                </a>
                <a
                  href={company.booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border-2 border-maroon px-6 py-3 text-lg font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Get Professional Analysis
                </a>
              </div>
            </div>

            {/* Stats Card */}
            <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg lg:mt-0">
              <h3 className="mb-4 font-semibold text-maroon">Calculator Features</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Methodologies:</span>
                  <strong className="text-gray-900">3 Approaches</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Export Options:</span>
                  <strong className="text-gray-900">PDF, Excel</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Scenarios:</span>
                  <strong className="text-gray-900">Multiple</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Real-time:</span>
                  <strong className="text-gray-900">Instant Results</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Professional:</span>
                  <strong className="text-gray-900">Industry Standard</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Selection Overview */}
      <section id="calculators" className="scroll-mt-20 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <h2 className="mb-3 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Choose Your Calculator
            </h2>
            <p className="text-lg text-gray-600">
              Select the valuation methodology that best fits your analysis needs
            </p>
          </div>

          <div className="mb-12 grid gap-6 sm:grid-cols-3">
            {/* VC Method Card */}
            <a
              href="#vc-method"
              className="group rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-maroon/10">
                <Rocket className="h-6 w-6 text-maroon" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">VC Method Calculator</h3>
              <p className="mb-4 text-sm text-gray-600">
                Calculate pre-money valuation based on target returns and exit multiples. Ideal for
                venture capital investment analysis.
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-maroon group-hover:underline">
                <Calculator className="mr-1 h-4 w-4" />
                Use Calculator
              </span>
            </a>

            {/* Scorecard Card */}
            <a
              href="#scorecard"
              className="group rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-maroon/10">
                <ClipboardList className="h-6 w-6 text-maroon" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">Scorecard Valuation</h3>
              <p className="mb-4 text-sm text-gray-600">
                Compare your startup against market averages across key factors to determine relative
                valuation.
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-maroon group-hover:underline">
                <Calculator className="mr-1 h-4 w-4" />
                Use Calculator
              </span>
            </a>

            {/* DCF Card */}
            <a
              href="#dcf"
              className="group rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-maroon/10">
                <TrendingUp className="h-6 w-6 text-maroon" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">DCF Calculator</h3>
              <p className="mb-4 text-sm text-gray-600">
                Discounted cash flow analysis based on projected financials and risk-adjusted
                discount rates.
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-maroon group-hover:underline">
                <Calculator className="mr-1 h-4 w-4" />
                Use Calculator
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* VC Method Calculator Section */}
      <section id="vc-method" className="scroll-mt-20 bg-gray-50 py-12">
        <div className="mx-auto max-w-3xl px-4">
          <VCMethodCalculator />
        </div>
      </section>

      {/* Scorecard Calculator Section */}
      <section id="scorecard" className="scroll-mt-20 py-12">
        <div className="mx-auto max-w-3xl px-4">
          <ScorecardCalculator />
        </div>
      </section>

      {/* DCF Calculator Section */}
      <section id="dcf" className="scroll-mt-20 bg-gray-50 py-12">
        <div className="mx-auto max-w-3xl px-4">
          <DCFCalculator />
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-6">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-amber-800">
              <AlertTriangle className="h-5 w-5" />
              Important Disclaimer
            </h3>
            <p className="mb-3 text-gray-700">
              These calculators provide estimates for educational and planning purposes only. Results
              should not be considered as professional valuation opinions or investment advice.
            </p>
            <ul className="list-disc space-y-1 pl-6 text-gray-700">
              <li>Calculations are based on simplified methodologies and assumptions</li>
              <li>
                Professional valuations require comprehensive analysis of multiple factors
              </li>
              <li>
                Always consult with qualified financial advisors for investment decisions
              </li>
              <li>
                For formal valuations, please{' '}
                <a href={company.booking.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-maroon hover:underline">
                  contact our team
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Professional Services CTA */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-3 font-heading text-3xl font-bold text-gray-900">
            Need a Professional Valuation?
          </h2>
          <p className="mb-8 text-lg text-gray-600">
            While our calculators provide useful estimates, professional valuations require
            comprehensive analysis. Get expert guidance from our experienced team.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/409a-valuation"
              className="inline-flex items-center rounded-lg bg-maroon px-6 py-3 text-lg font-semibold text-white shadow-md transition-colors hover:bg-maroon-dark"
            >
              <Gavel className="mr-2 h-5 w-5" />
              409A Valuation
            </Link>
            <Link
              href="/company-valuation"
              className="inline-flex items-center rounded-lg border-2 border-maroon px-6 py-3 text-lg font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white"
            >
              <Building2 className="mr-2 h-5 w-5" />
              Company Valuation
            </Link>
            <a
              href={company.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg bg-emerald-600 px-6 py-3 text-lg font-semibold text-white shadow-md transition-colors hover:bg-emerald-700"
            >
              <CalendarCheck className="mr-2 h-5 w-5" />
              Schedule Consultation
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
