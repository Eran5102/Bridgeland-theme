import Link from 'next/link';
import {
  Scale,
  Building2,
  BarChart3,
  Calculator,
  Handshake,
  Globe,
  DollarSign,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { services } from '@/data/services';

const iconMap: Record<string, React.ReactNode> = {
  Scale: <Scale className="w-6 h-6 text-maroon" />,
  Building2: <Building2 className="w-6 h-6 text-maroon" />,
  BarChart3: <BarChart3 className="w-6 h-6 text-maroon" />,
  Calculator: <Calculator className="w-6 h-6 text-maroon" />,
  Handshake: <Handshake className="w-6 h-6 text-maroon" />,
  Globe: <Globe className="w-6 h-6 text-maroon" />,
};

export default function ServiceCards() {
  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Financial Advisory Services
          </h2>
          <p className="text-lg text-gray-500">
            From business valuation to capital advisory, we provide the expertise
            and insights you need to make informed financial decisions.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-[5px] hover:shadow-xl"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="bg-maroon/10 rounded-full w-[60px] h-[60px] flex items-center justify-center">
                  {iconMap[service.icon] || <Scale className="w-6 h-6 text-maroon" />}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900 text-center mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm mb-4 flex-grow">
                {service.description}
              </p>

              {/* Price + Timeline */}
              <div className="flex justify-between text-sm text-gray-400 mb-4">
                <span className="inline-flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  {service.priceRange}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {service.timeline}
                </span>
              </div>

              {/* CTA */}
              <Link
                href={service.href}
                className="w-full inline-flex items-center justify-center gap-2 bg-maroon text-white py-2.5 rounded-lg font-semibold hover:bg-maroon-dark transition-colors duration-200"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
