import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, Calendar } from 'lucide-react';
import { company } from '@/data/company';
import { faqCategories, allFaqs } from '@/data/faqs';
import JsonLd from '@/components/seo/JsonLd';
import Accordion, { AccordionItem } from '@/components/ui/Accordion';

/* -------------------------------------------------------------------------- */
/*  Metadata                                                                   */
/* -------------------------------------------------------------------------- */

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Find answers to common questions about 409A valuations, our process, pricing, audit defense, and more. Bridgeland Advisors FAQ.',
  openGraph: {
    title: 'FAQ | Bridgeland Advisors',
    description:
      'Answers to common questions about 409A valuations, pricing, timelines, and our financial advisory services.',
  },
};

/* -------------------------------------------------------------------------- */
/*  FAQ JSON-LD Schema                                                         */
/* -------------------------------------------------------------------------- */

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: allFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

/* -------------------------------------------------------------------------- */
/*  Page Component                                                             */
/* -------------------------------------------------------------------------- */

export default function FAQPage() {
  return (
    <>
      <JsonLd schema={faqSchema} />

      {/* ==================== Hero ==================== */}
      <section
        className="relative py-16 sm:py-20 text-white"
        style={{
          background: 'linear-gradient(135deg, #8B0000 0%, #660000 100%)',
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gold">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about our valuation services,
            processes, and expertise. Can&apos;t find what you&apos;re looking
            for? We&apos;re here to help.
          </p>
        </div>
      </section>

      {/* ==================== FAQ Content ==================== */}
      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category) => (
            <div key={category.id} className="mb-10 last:mb-0">
              {/* Category heading */}
              <h2 className="text-2xl font-bold text-gray-900 mb-5 pb-2 border-b border-gray-200">
                {category.label}
              </h2>

              <Accordion>
                {category.faqs.map((faq, i) => (
                  <AccordionItem
                    key={`${category.id}-${i}`}
                    title={faq.question}
                    defaultOpen={category.id === '409a' && i === 0}
                  >
                    <p>{faq.answer}</p>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {/* ==================== Still Have Questions CTA ==================== */}
          <div className="text-center mt-14 pt-10 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6 max-w-lg mx-auto">
              Can&apos;t find the answer you&apos;re looking for? We&apos;re here to help
              with any questions about our services.
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href={company.phone.il.href}
                className="inline-flex items-center gap-2 bg-maroon text-white px-6 py-3 rounded-lg font-semibold shadow-sm hover:bg-maroon-dark transition-colors duration-200"
              >
                <Phone className="w-5 h-5" />
                Call {company.phone.il.display}
              </a>
              <a
                href={`mailto:${company.email.primary}?subject=FAQ%20Question`}
                className="inline-flex items-center gap-2 border-2 border-maroon text-maroon px-6 py-3 rounded-lg font-semibold hover:bg-maroon/5 transition-colors duration-200"
              >
                <Mail className="w-5 h-5" />
                Email Your Question
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
