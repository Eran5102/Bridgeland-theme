import { Calendar, ArrowRight } from 'lucide-react';
import { company } from '@/data/company';
import HeroDashboard from './HeroDashboard';

export default function HeroSection() {
  return (
    <section
      className="relative pt-12 pb-20"
      style={{
        background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
      }}
    >
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23800000' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3Ccircle cx='53' cy='53' r='1'/%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[60vh]">
          {/* Left column - Text */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Expert Financial Advisory for{' '}
              <span className="text-maroon">Strategic Growth</span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Bridgeland Advisors provides comprehensive business valuation, capital advisory,
              and financial modeling services to help companies navigate complex financial decisions
              with confidence and precision.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={company.calendly.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-maroon text-white px-7 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-maroon-dark hover:shadow-lg transition-all duration-200"
              >
                <Calendar className="w-5 h-5" />
                Schedule Consultation
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 border-2 border-maroon text-maroon px-7 py-3 rounded-lg text-lg font-semibold hover:bg-maroon hover:text-white transition-all duration-200"
              >
                <ArrowRight className="w-5 h-5" />
                Explore Services
              </a>
            </div>
          </div>

          {/* Right column - Dashboard mockup */}
          <div>
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}
