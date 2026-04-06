export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 'maya-cohen',
    name: 'Maya Cohen',
    role: 'CEO',
    company: 'Montopay',
    quote:
      "Collaborating with Eran was effortless. The professionalism and streamlined process made it an outstanding experience. They really paid attention to what I needed and nailed it. Communication was clear and timely, which made the entire project run smoothly. I'd totally recommend Eran and the team for their awesome service and dedication.",
    rating: 5,
  },
  {
    id: 'josh-harro',
    name: 'Josh Harro',
    role: 'Director of Operations',
    company: 'Itur Intelligence',
    quote:
      'Eran supported us with our 409A valuation. He was prompt, professional, and the process was seamless. They met our timeline and delivered a report we submitted to our investors and other stakeholders with confidence. Thanks!',
    rating: 5,
  },
  {
    id: 'uriel-herman',
    name: 'Uriel Herman',
    role: 'CEO',
    company: 'Extreme Simulations',
    quote:
      "Working with Eran was a pleasure. Our timeline was tight and he met every deadline. I received a comprehensive, professional package that helped us in our fundraising and internal processes. I'd definitely recommend him to other founders.",
    rating: 5,
  },
  {
    id: 'boaz-fraiman',
    name: 'Boaz Fraiman',
    role: 'Startup Founder',
    company: '',
    quote:
      'I highly recommend Bridgeland Advisors for their exceptional service in constructing a 409A valuation for our company. They demonstrated utmost professionalism and efficiency throughout the process.',
    rating: 5,
  },
  {
    id: 'david-cooper',
    name: 'David Cooper',
    role: 'Investment Professional',
    company: '',
    quote:
      'An absolute gem! Eran is a true expert in the field of VC finance and cap tables. He is an excellent communicator and an outstanding teacher.',
    rating: 5,
  },
];
