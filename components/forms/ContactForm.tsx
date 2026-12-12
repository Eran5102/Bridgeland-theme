'use client';

import { useState, type FormEvent, type ChangeEvent } from 'react';
import {
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Send,
  Gavel,
  Building2,
  Droplets,
  Coins,
  Calculator,
  HelpCircle,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

interface FormData {
  // Step 1 - Service
  service: string;
  // Step 2 - Project details
  company: string;
  industry: string;
  stage: string;
  timeline: string;
  message: string;
  // Step 3 - Contact info
  name: string;
  title: string;
  email: string;
  phone: string;
  contactMethod: string;
  privacyConsent: boolean;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const SERVICE_OPTIONS = [
  { value: '409a-valuation', label: '409A Valuation', description: 'IRS-compliant equity valuation', Icon: Gavel },
  { value: 'company-valuation', label: 'Company Valuation', description: 'Business valuation for M&A', Icon: Building2 },
  { value: 'waterfall-analysis', label: 'Waterfall Analysis', description: 'Exit scenario modeling', Icon: Droplets },
  { value: 'digital-asset-valuation', label: 'Digital Asset Valuation', description: 'Token and crypto fair value', Icon: Coins },
  { value: 'financial-modeling', label: 'Financial Modeling', description: 'Custom financial models', Icon: Calculator },
  { value: 'other', label: 'Other / Not Sure', description: "Let's discuss your needs", Icon: HelpCircle },
] as const;

const INDUSTRY_OPTIONS = [
  'Technology / Software',
  'Healthcare / Biotech',
  'Fintech / Financial Services',
  'E-commerce / Retail',
  'Manufacturing',
  'Professional Services',
  'Real Estate',
  'Other',
];

const STAGE_OPTIONS = [
  'Pre-Seed',
  'Seed',
  'Series A',
  'Series B',
  'Series C+',
  'Growth Stage',
  'Mature',
];

const TIMELINE_OPTIONS = [
  { value: 'urgent', label: 'Urgent (1-2 weeks)' },
  { value: 'standard', label: 'Standard (2-4 weeks)' },
  { value: 'flexible', label: 'Flexible (4+ weeks)' },
];

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const INITIAL_DATA: FormData = {
  service: '',
  company: '',
  industry: '',
  stage: '',
  timeline: '',
  message: '',
  name: '',
  title: '',
  email: '',
  phone: '',
  contactMethod: 'email',
  privacyConsent: false,
};

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  /* ------ field helpers ------ */
  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    set(name as keyof FormData, value);
  }

  /* ------ validation ------ */
  function validateStep(s: number): boolean {
    const errs: Partial<Record<keyof FormData, string>> = {};

    if (s === 1 && !data.service) {
      errs.service = 'Please select a service';
    }

    if (s === 2) {
      if (!data.company.trim()) errs.company = 'Company name is required';
      if (!data.industry) errs.industry = 'Please select an industry';
      if (!data.stage) errs.stage = 'Please select a stage';
      if (!data.timeline) errs.timeline = 'Please select a timeline';
    }

    if (s === 3) {
      if (!data.name.trim()) errs.name = 'Full name is required';
      if (!data.email.trim()) errs.email = 'Email address is required';
      else if (!validateEmail(data.email)) errs.email = 'Please enter a valid email';
      if (!data.privacyConsent) errs.privacyConsent = 'You must accept the privacy policy';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function nextStep() {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, 3));
  }

  function prevStep() {
    setStep((s) => Math.max(s - 1, 1));
  }

  /* ------ submit ------ */
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateStep(3)) return;

    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Submission failed');

      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  /* ------ step indicator ------ */
  const steps = ['Service', 'Details', 'Contact'];

  /* ---------------------------------------------------------------------- */
  /*  Render                                                                 */
  /* ---------------------------------------------------------------------- */

  if (status === 'success') {
    return (
      <div className="text-center py-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-green-700 mb-3">Thank You!</h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          Your consultation request has been received. Eran will respond within
          2 hours during business hours (9 AM - 6 PM IST).
        </p>
        <div className="bg-gray-50 rounded-lg p-5 max-w-md mx-auto text-left">
          <h4 className="font-semibold text-gray-900 mb-3">What happens next?</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              Review of your consultation request
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              Initial call to understand your needs
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              Custom proposal and timeline
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              Project kickoff and execution
            </li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* ---------- Progress indicator ---------- */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((label, i) => {
          const stepNum = i + 1;
          const isActive = stepNum === step;
          const isCompleted = stepNum < step;

          return (
            <div key={label} className="flex items-center flex-1 last:flex-initial">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-200 ${
                    isCompleted
                      ? 'bg-green-500 text-white'
                      : isActive
                        ? 'bg-maroon text-white'
                        : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    stepNum
                  )}
                </div>
                <span
                  className={`text-xs mt-1.5 font-medium ${
                    isActive || isCompleted ? 'text-maroon' : 'text-gray-400'
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-3 mt-[-18px] ${
                    isCompleted ? 'bg-green-400' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* ================== Step 1: Service ================== */}
        {step === 1 && (
          <div>
            <h4 className="text-xl font-semibold text-gray-900 mb-5">
              What service are you interested in?
            </h4>

            <div className="grid sm:grid-cols-2 gap-3">
              {SERVICE_OPTIONS.map(({ value, label, description, Icon }) => {
                const selected = data.service === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => set('service', value)}
                    className={`flex flex-col items-center text-center p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                      selected
                        ? 'border-maroon bg-maroon text-white shadow-md'
                        : 'border-gray-200 bg-white hover:border-maroon/40 hover:-translate-y-0.5 hover:shadow-sm'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 mb-2 ${selected ? 'text-white' : 'text-maroon'}`}
                    />
                    <span className="font-semibold text-sm">{label}</span>
                    <span
                      className={`text-xs mt-1 ${selected ? 'text-white/80' : 'text-gray-500'}`}
                    >
                      {description}
                    </span>
                  </button>
                );
              })}
            </div>

            {errors.service && (
              <p className="mt-3 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" /> {errors.service}
              </p>
            )}

            <div className="flex justify-end mt-6">
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex items-center gap-2 bg-maroon text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-maroon-dark transition-colors duration-200 cursor-pointer"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================== Step 2: Details ================== */}
        {step === 2 && (
          <div>
            <h4 className="text-xl font-semibold text-gray-900 mb-5">
              Tell us about your project
            </h4>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Company */}
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name *
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  value={data.company}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition ${
                    errors.company ? 'border-red-400' : 'border-gray-300'
                  }`}
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-red-600">{errors.company}</p>
                )}
              </div>

              {/* Industry */}
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
                  Industry *
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={data.industry}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition ${
                    errors.industry ? 'border-red-400' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Industry</option>
                  {INDUSTRY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.industry && (
                  <p className="mt-1 text-xs text-red-600">{errors.industry}</p>
                )}
              </div>

              {/* Stage */}
              <div>
                <label htmlFor="stage" className="block text-sm font-medium text-gray-700 mb-1">
                  Company Stage *
                </label>
                <select
                  id="stage"
                  name="stage"
                  value={data.stage}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition ${
                    errors.stage ? 'border-red-400' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Stage</option>
                  {STAGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.stage && (
                  <p className="mt-1 text-xs text-red-600">{errors.stage}</p>
                )}
              </div>

              {/* Timeline */}
              <div>
                <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Timeline *
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={data.timeline}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition ${
                    errors.timeline ? 'border-red-400' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Timeline</option>
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.timeline && (
                  <p className="mt-1 text-xs text-red-600">{errors.timeline}</p>
                )}
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={data.message}
                  onChange={handleChange}
                  placeholder="Please provide additional context about your project, specific requirements, or any questions you have..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition"
                />
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={prevStep}
                className="inline-flex items-center gap-2 border-2 border-maroon text-maroon px-6 py-2.5 rounded-lg font-semibold hover:bg-maroon/5 transition-colors duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex items-center gap-2 bg-maroon text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-maroon-dark transition-colors duration-200 cursor-pointer"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================== Step 3: Contact ================== */}
        {step === 3 && (
          <div>
            <h4 className="text-xl font-semibold text-gray-900 mb-5">
              Your contact information
            </h4>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={data.name}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition ${
                    errors.name ? 'border-red-400' : 'border-gray-300'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                  Job Title
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={data.title}
                  onChange={handleChange}
                  placeholder="e.g., CEO, CFO, Founder"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={data.email}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition ${
                    errors.email ? 'border-red-400' : 'border-gray-300'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={data.phone}
                  onChange={handleChange}
                  placeholder="Include country code"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon/50 focus:border-maroon transition"
                />
              </div>

              {/* Preferred contact method */}
              <div className="sm:col-span-2">
                <span className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Contact Method
                </span>
                <div className="flex gap-4 flex-wrap">
                  {(['email', 'phone', 'whatsapp'] as const).map((method) => (
                    <label
                      key={method}
                      className="inline-flex items-center gap-2 cursor-pointer text-sm text-gray-700"
                    >
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method}
                        checked={data.contactMethod === method}
                        onChange={handleChange}
                        className="accent-maroon"
                      />
                      {method === 'email' && 'Email'}
                      {method === 'phone' && 'Phone'}
                      {method === 'whatsapp' && 'WhatsApp'}
                    </label>
                  ))}
                </div>
              </div>

              {/* Privacy consent */}
              <div className="sm:col-span-2">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.privacyConsent}
                    onChange={(e) => set('privacyConsent', e.target.checked as unknown as string as unknown as boolean)}
                    className="accent-maroon mt-1"
                  />
                  <span className="text-sm text-gray-600">
                    I agree to the{' '}
                    <a
                      href="/privacy-policy"
                      target="_blank"
                      className="text-maroon underline hover:text-maroon-dark"
                    >
                      Privacy Policy
                    </a>{' '}
                    and consent to being contacted about my inquiry.
                  </span>
                </label>
                {errors.privacyConsent && (
                  <p className="mt-1 text-xs text-red-600">{errors.privacyConsent}</p>
                )}
              </div>
            </div>

            {/* Error banner */}
            {status === 'error' && (
              <div className="mt-4 flex items-center gap-2 bg-red-50 text-red-700 rounded-lg px-4 py-3 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                There was an error sending your message. Please try again or
                contact us directly at eran@bridgeland-advisors.com.
              </div>
            )}

            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={prevStep}
                className="inline-flex items-center gap-2 border-2 border-maroon text-maroon px-6 py-2.5 rounded-lg font-semibold hover:bg-maroon/5 transition-colors duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 bg-maroon text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-maroon-dark transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Consultation Request
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
