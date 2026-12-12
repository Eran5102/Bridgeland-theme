'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu,
  X,
  ChevronDown,
  Calendar,
  Scale,
  Building2,
  BarChart3,
  Handshake,
  Calculator,
  Globe,
} from 'lucide-react';
import { useContactModal } from '@/components/features/ContactModalProvider';
import { company } from '@/data/company';

/* ---------- data ---------- */
const serviceItems = [
  { label: '409A Valuation', href: '/409a-valuation', Icon: Scale },
  { label: 'Company Valuation', href: '/company-valuation', Icon: Building2 },
  { label: 'Exit Waterfall', href: '/waterfall-analysis', Icon: BarChart3 },
  { label: 'Capital Raising', href: '/capital-raising', Icon: Handshake },
  { label: 'Calculators', href: '/calculators', Icon: Calculator },
  { label: 'Transfer Pricing', href: '/transfer-pricing-studies', Icon: Globe },
];

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '#', isContact: true },
];

/* ---------- component ---------- */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { openContactModal } = useContactModal();

  /* scroll listener */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* close dropdown on outside click */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  /* lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  /* Desktop hover helpers with small delay so the pointer can travel into the dropdown */
  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? 'shadow-md backdrop-blur-md bg-white/95' : 'shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* ---- Logo ---- */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0"
            onClick={closeMobile}
          >
            <Image
              src="/logo.png"
              alt="Bridgeland Advisors"
              width={45}
              height={45}
              priority
            />
            <div className="hidden sm:block">
              <span className="block text-lg font-bold text-maroon leading-tight">
                Bridgeland Advisors
              </span>
              <span className="block text-xs text-gray-500 leading-tight">
                Strategic Valuation &amp; Advisory
              </span>
            </div>
          </Link>

          {/* ---- Desktop nav ---- */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                /* Services with dropdown */
                <div
                  key={link.label}
                  className="relative"
                  ref={dropdownRef}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-maroon rounded-md transition-colors"
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </Link>

                  {/* Dropdown panel */}
                  <div
                    className={`absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 transition-all duration-200 origin-top ${
                      servicesOpen
                        ? 'opacity-100 scale-100 visible'
                        : 'opacity-0 scale-95 invisible'
                    }`}
                  >
                    {serviceItems.map(({ label, href, Icon }, idx) => (
                      <div key={href}>
                        {idx === 3 && (
                          <hr className="my-1 border-gray-100" />
                        )}
                        <Link
                          href={href}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-maroon/5 hover:text-maroon transition-colors"
                        >
                          <Icon className="w-4 h-4 text-maroon shrink-0" />
                          {label}
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              ) : link.isContact ? (
                <button
                  key={link.label}
                  onClick={openContactModal}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-maroon rounded-md transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-maroon rounded-md transition-colors"
                >
                  {link.label}
                </Link>
              ),
            )}

            {/* CTA */}
            <a
              href={company.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 inline-flex items-center gap-2 px-5 py-2.5 bg-maroon text-white text-sm font-semibold rounded-lg shadow-sm hover:bg-maroon-dark hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Schedule Consultation
            </a>
          </nav>

          {/* ---- Mobile hamburger ---- */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            <div className="relative w-6 h-6">
              <Menu
                className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  mobileOpen
                    ? 'opacity-0 rotate-90 scale-0'
                    : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  mobileOpen
                    ? 'opacity-100 rotate-0 scale-100'
                    : 'opacity-0 -rotate-90 scale-0'
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* ---- Mobile menu ---- */}
      <div
        className={`lg:hidden fixed inset-0 top-[72px] bg-white z-40 overflow-y-auto transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-full pointer-events-none'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 py-6 space-y-1">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.label}>
                <button
                  onClick={() => setServicesOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-3 py-3 text-base font-medium text-gray-700 hover:text-maroon hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                >
                  {link.label}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    servicesOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="pl-4 py-1 space-y-1">
                    {serviceItems.map(({ label, href, Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={closeMobile}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-600 hover:text-maroon hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <Icon className="w-4 h-4 text-maroon shrink-0" />
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : link.isContact ? (
              <button
                key={link.label}
                onClick={() => {
                  closeMobile();
                  openContactModal();
                }}
                className="w-full text-left block px-3 py-3 text-base font-medium text-gray-700 hover:text-maroon hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMobile}
                className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-maroon hover:bg-gray-50 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ),
          )}

          {/* Mobile CTA */}
          <div className="pt-4">
            <a
              href={company.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-maroon text-white font-semibold rounded-lg shadow-sm hover:bg-maroon-dark transition-colors cursor-pointer"
            >
              <Calendar className="w-5 h-5" />
              Schedule Consultation
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
