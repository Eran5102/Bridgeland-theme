export const company = {
  name: 'Bridgeland Advisors',
  alternateName: 'Bridgeland Advisory Services',
  tagline: 'Strategic Valuation & Advisory',
  description:
    'Expert 409A valuations and strategic financial advisory services for startups and growth companies. 15+ years of experience in investment banking, corporate law, and financial advisory.',
  seoDescription:
    'Expert 409A valuations and strategic financial advisory by Eran Ben Avi. Fast, compliant, audit-ready valuations for startups and growth companies. 14-day turnaround guaranteed.',
  motto: 'Powered by expertise, driven by results',

  phone: {
    us: {
      display: '+1 (215) 313-3224',
      href: 'tel:+12153133224',
      label: 'US Clients',
    },
    il: {
      display: '+972-50-6842937',
      href: 'tel:+972-50-6842937',
      label: 'International',
    },
  },

  email: {
    primary: 'eran@bridgeland-advisors.com',
    info: 'info@bridgeland-advisors.com',
  },

  address: {
    street: '19 Ner Halayla St.',
    city: 'Even Yehuda',
    region: 'Center District',
    country: 'Israel',
    countryCode: 'IL',
    geo: {
      latitude: '32.2667',
      longitude: '34.8833',
    },
  },

  social: {
    linkedin: 'https://www.linkedin.com/in/eranbenavi/',
  },

  whatsapp: {
    url: 'https://wa.me/12153133224?text=Hi%20Eran,%20I\'m%20interested%20in%20learning%20more%20about%20your%20valuation%20services.',
    phone: '12153133224',
  },

  value8: {
    // Eran's equity management platform (free cap table for founders)
    url: 'https://value8.ai',
  },

  booking: {
    // Google Calendar booking page for a free 30-minute call
    url: 'https://calendar.app.google/rRGXySEKCZqLeRQ97',
  },

  founder: {
    name: 'Eran Ben Avi',
    title: 'Managing Partner',
    yearsExperience: '15+',
    description:
      'Expert in 409A valuations, venture capital finance, and strategic corporate advisory with 15+ years experience',
    expertise: [
      '409A Valuation',
      'Venture Capital',
      'Startup Valuation',
      'Cap Table Management',
      'Financial Advisory',
      'Exit Waterfall Analysis',
    ],
    linkedin: 'https://www.linkedin.com/in/eranbenavi/',
  },

  serviceAreas: ['Worldwide', 'United States', 'Israel', 'Europe'],

  rating: {
    value: '4.9',
    reviewCount: 6,
    bestRating: 5,
  },

  responseTime: 'Within 2 hours during business hours',
} as const;
