'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Award,
  ShieldCheck,
  Clock,
  Handshake,
  User,
  Quote,
} from 'lucide-react';
import { testimonials } from '@/data/testimonials';

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + total) % total);
  }, [total]);

  // Auto-advance every 5 seconds
  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  const t = testimonials[current];

  return (
    <section
      className="py-16 sm:py-20"
      style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 font-serif">
            Client Success Stories
          </h2>
          <p className="text-lg text-gray-500">
            Trusted by startups and growth companies worldwide
          </p>
        </div>

        {/* Carousel */}
        <div className="flex justify-center">
          <div className="w-full max-w-3xl relative">
            {/* Card */}
            <div className="bg-white rounded-2xl shadow-xl border-0 relative overflow-hidden">
              {/* Quote watermark */}
              <div className="absolute top-0 left-0 p-6 opacity-10">
                <Quote className="w-12 h-12 text-maroon" />
              </div>

              <div className="p-8 sm:p-12 text-center relative">
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="mb-8">
                  <p className="text-gray-800 text-lg leading-relaxed italic font-serif">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-center gap-3">
                  <div className="bg-maroon/10 rounded-full w-[60px] h-[60px] flex items-center justify-center">
                    <User className="w-6 h-6 text-maroon" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-900 text-lg">{t.name}</div>
                    <div className="text-sm text-gray-500">
                      {t.role}
                      {t.company ? `, ${t.company}` : ''}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Prev / Next buttons */}
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 bg-maroon rounded-full w-10 h-10 flex items-center justify-center text-white shadow-lg hover:bg-maroon-dark transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 bg-maroon rounded-full w-10 h-10 flex items-center justify-center text-white shadow-lg hover:bg-maroon-dark transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-maroon w-6'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="flex justify-center mt-10">
          <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <Award className="w-8 h-8 text-maroon mx-auto mb-2" />
                <div className="font-semibold text-gray-900">4.9/5 Rating</div>
                <span className="text-sm text-gray-500">Client Satisfaction</span>
              </div>
              <div>
                <ShieldCheck className="w-8 h-8 text-maroon mx-auto mb-2" />
                <div className="font-semibold text-gray-900">100% Compliant</div>
                <span className="text-sm text-gray-500">IRS Standards</span>
              </div>
              <div>
                <Clock className="w-8 h-8 text-maroon mx-auto mb-2" />
                <div className="font-semibold text-gray-900">14 Days</div>
                <span className="text-sm text-gray-500">Average Delivery</span>
              </div>
              <div>
                <Handshake className="w-8 h-8 text-maroon mx-auto mb-2" />
                <div className="font-semibold text-gray-900">Audit Defense</div>
                <span className="text-sm text-gray-500">Included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
