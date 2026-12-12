import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

/** Inline LinkedIn SVG -- lucide-react does not ship brand icons. */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

const serviceLinks = [
  { label: '409A Valuation', href: '/409a-valuation' },
  { label: 'Company Valuation', href: '/company-valuation' },
  { label: 'Startup Valuation', href: '/startup-valuation' },
  { label: 'Waterfall Analysis', href: '/waterfall-analysis' },
  { label: 'Digital Asset Valuation', href: '/digital-asset-valuation' },
  { label: 'Term Sheet Negotiation', href: '/term-sheet-negotiation' },
];

const resourceLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Resource Library', href: '/resources' },
  { label: 'Calculators', href: '/calculators' },
  { label: 'Insights', href: '/insights' },
];

function FooterLogo() {
  return (
    <svg
      width="32"
      height="24"
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 25 Q 15 10, 20 25 Q 25 5, 35 25"
        stroke="#8B0000"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M2 25 Q 20 0, 38 25"
        stroke="#8B0000"
        strokeWidth="3"
        fill="none"
      />
      <line x1="8" y1="20" x2="8" y2="25" stroke="#8B0000" strokeWidth="1.5" />
      <line x1="13" y1="15" x2="13" y2="25" stroke="#8B0000" strokeWidth="1.5" />
      <line x1="20" y1="8" x2="20" y2="25" stroke="#8B0000" strokeWidth="1.5" />
      <line x1="27" y1="15" x2="27" y2="25" stroke="#8B0000" strokeWidth="1.5" />
      <line x1="32" y1="20" x2="32" y2="25" stroke="#8B0000" strokeWidth="1.5" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-footer text-gray-300 pt-16 pb-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ---- 4-column grid ---- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 -- Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FooterLogo />
              <h3 className="text-white text-lg font-bold">
                Bridgeland Advisors
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Expert 409A valuations and strategic financial advisory services
              for startups and growth companies. 15+ years of experience in
              investment banking, corporate law, and financial advisory.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/eranbenavi/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href="mailto:eran@bridgeland-advisors.com"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="tel:+972-50-6842937"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Phone"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 -- Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 -- Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 -- Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Contact Information
            </h4>

            {/* Emails */}
            <div className="flex items-start gap-2 mb-3">
              <Mail className="w-4 h-4 text-maroon mt-1 shrink-0" />
              <div className="text-sm space-y-1">
                <a
                  href="mailto:eran@bridgeland-advisors.com"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  eran@bridgeland-advisors.com
                </a>
                <a
                  href="mailto:info@bridgeland-advisors.com"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  info@bridgeland-advisors.com
                </a>
              </div>
            </div>

            {/* Phones */}
            <div className="flex items-start gap-2 mb-3">
              <Phone className="w-4 h-4 text-maroon mt-1 shrink-0" />
              <div className="text-sm space-y-1">
                <div>
                  <a
                    href="tel:+12153133224"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    +1 (215) 313-3224
                  </a>{' '}
                  <span className="text-gray-500 text-xs">(US Clients)</span>
                </div>
                <div>
                  <a
                    href="tel:+972-50-6842937"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    +972-50-6842937
                  </a>{' '}
                  <span className="text-gray-500 text-xs">(International)</span>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-2 mb-5">
              <MapPin className="w-4 h-4 text-maroon mt-1 shrink-0" />
              <p className="text-sm text-gray-400">
                19 Ner Halayla St.
                <br />
                Even Yehuda, Israel
              </p>
            </div>

            {/* Quick actions */}
            <div className="flex flex-wrap gap-2">
              <a
                href="mailto:eran@bridgeland-advisors.com?subject=409A Valuation Inquiry"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-maroon text-white text-sm font-medium rounded-lg hover:bg-maroon-dark transition-colors"
              >
                <Mail className="w-4 h-4" />
                Quick Email
              </a>
              <a
                href="tel:+12153133224"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-400 text-gray-300 text-sm font-medium rounded-lg hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call US
              </a>
            </div>
          </div>
        </div>

        {/* ---- Divider ---- */}
        <hr className="my-8 border-gray-600" />

        {/* ---- Bottom bar ---- */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p className="text-gray-400">
              &copy; {year} Bridgeland Advisors. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link
                href="/privacy-policy"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/sitemap"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
          <span className="text-gray-500 text-xs">
            Powered by expertise, driven by results
          </span>
        </div>
      </div>
    </footer>
  );
}
