import { Phone, Mail, Calendar, Clock } from 'lucide-react';
import { company } from '@/data/company';

export default function CTASection() {
  return (
    <section
      id="contact"
      className="py-16 sm:py-20"
      style={{
        background: 'linear-gradient(135deg, #800000 0%, #600000 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gold">Ready to Get Started?</h2>
          <p className="text-lg text-white/80 max-w-xl mx-auto mb-8">
            Schedule a consultation to discuss your valuation and financial advisory needs.
            Our team is ready to provide the expertise and insights your business requires.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={company.phone.il.href}
              className="inline-flex items-center gap-2 bg-white text-maroon px-7 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-gray-100 transition-colors duration-200"
            >
              <Phone className="w-5 h-5" />
              Call {company.phone.il.display}
            </a>
            <a
              href={`mailto:${company.email.primary}`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-7 py-3 rounded-lg text-lg font-semibold hover:bg-white/10 transition-colors duration-200"
            >
              <Mail className="w-5 h-5" />
              Send Email
            </a>
            <a
              href={company.calendly.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-7 py-3 rounded-lg text-lg font-semibold hover:bg-white/10 transition-colors duration-200"
            >
              <Calendar className="w-5 h-5" />
              Schedule Meeting
            </a>
          </div>

          {/* Response time */}
          <div className="mt-6">
            <p className="text-sm text-white/60 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              Typical response time: {company.responseTime}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
