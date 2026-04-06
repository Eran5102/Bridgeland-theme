'use client';

import { TrendingUp, Award, ShieldCheck, CheckCircle } from 'lucide-react';
import Image from 'next/image';

const topRowLogos = [
  { src: '/logos/extreme simulations.jpeg', alt: 'Extreme Simulations' },
  { src: '/logos/monto.jpeg', alt: 'Montopay' },
  { src: '/logos/itur_intelligence_logo.jpg', alt: 'Itur Intelligence' },
  { src: '/logos/detectx_logo.jpg', alt: 'DetectX' },
  { src: '/logos/datumate_logo.jpg', alt: 'Datumate' },
  { src: '/logos/corbelpay_logo.jpg', alt: 'CorbelPay' },
  { src: '/logos/genetika_logo.jpeg', alt: 'Genetika' },
  { src: '/logos/getpackage_logo.jpg', alt: 'GetPackage' },
  { src: '/logos/keyport.png', alt: 'Keyport' },
  { src: '/logos/lawflex_logo.jpeg', alt: 'LawFlex' },
  { src: '/logos/lightyx_logo.jpeg', alt: 'LightyX' },
  { src: '/logos/omnistruct_logo.jpeg', alt: 'Omnistruct' },
  { src: '/logos/canotera_logo.jpeg', alt: 'Canotera' },
];

const bottomRowLogos = [
  { src: '/logos/carevature_medical_ltd__logo.jpeg', alt: 'Carevature Medical' },
  { src: '/logos/dolphinecare logo.jpeg', alt: 'Dolphine Care' },
  { src: '/logos/globein_logo.jpeg', alt: 'GlobeIn' },
  { src: '/logos/indieflow_logo.jpeg', alt: 'IndieFlow' },
  { src: '/logos/libba_logo.jpeg', alt: 'Libba' },
  { src: '/logos/lotoo sheli.png', alt: 'Lotoo Sheli' },
  { src: '/logos/moon_shot_ai_logo.jpeg', alt: 'Moon Shot AI' },
  { src: '/logos/p3_media_inc_logo.jpeg', alt: 'P3 Media Inc' },
  { src: '/logos/p3_media_nyc_logo.jpeg', alt: 'P3 Media NYC' },
  { src: '/logos/reininsurtech_logo.jpeg', alt: 'Rein InsurTech' },
  { src: '/logos/verticalfield_logo.jpeg', alt: 'VerticalField' },
  { src: '/logos/Zoog.jpg', alt: 'Zoog' },
  { src: '/logos/reinembedded_logo.jpg', alt: 'Rein Embedded' },
];

function LogoImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex-shrink-0 mx-4">
      <Image
        src={src}
        alt={alt}
        width={120}
        height={60}
        className="h-[60px] w-auto max-w-[120px] object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300"
      />
    </div>
  );
}

export default function ClientLogosCarousel() {
  return (
    <section
      className="py-16 sm:py-20 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      }}
    >
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23800000' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3Ccircle cx='53' cy='53' r='1'/%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10">
          <div className="inline-block relative mb-3">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 font-serif">
              Trusted by <span className="text-maroon">Leading Companies</span>
            </h2>
            <div
              className="mx-auto h-[3px] w-[100px] rounded"
              style={{
                background: 'linear-gradient(90deg, #800000 0%, #d4af37 100%)',
              }}
            />
          </div>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mt-3">
            Join 200+ successful companies who trust our expertise for their critical financial decisions
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="overflow-hidden relative py-5 bg-white/80 rounded-2xl backdrop-blur-sm border border-white/20 shadow-lg group"
        >
          {/* Top Row - scrolls left */}
          <div className="overflow-hidden mb-3">
            <div
              className="flex items-center w-[200%] group-hover:[animation-play-state:paused]"
              style={{ animation: 'logoScrollLeft 60s linear infinite' }}
            >
              {/* First set */}
              {topRowLogos.map((logo) => (
                <LogoImage key={`t1-${logo.alt}`} src={logo.src} alt={logo.alt} />
              ))}
              {/* Duplicate for seamless loop */}
              {topRowLogos.map((logo) => (
                <LogoImage key={`t2-${logo.alt}`} src={logo.src} alt={logo.alt} />
              ))}
            </div>
          </div>

          {/* Bottom Row - scrolls right */}
          <div className="overflow-hidden">
            <div
              className="flex items-center w-[200%] group-hover:[animation-play-state:paused]"
              style={{ animation: 'logoScrollRight 55s linear infinite' }}
            >
              {/* First set */}
              {bottomRowLogos.map((logo) => (
                <LogoImage key={`b1-${logo.alt}`} src={logo.src} alt={logo.alt} />
              ))}
              {/* Duplicate for seamless loop */}
              {bottomRowLogos.map((logo) => (
                <LogoImage key={`b2-${logo.alt}`} src={logo.src} alt={logo.alt} />
              ))}
            </div>
          </div>
        </div>

        {/* Stats Card Below Carousel */}
        <div className="flex justify-center mt-10">
          <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg border p-6">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {/* 200+ Valuations */}
              <div
                className="p-4 rounded-xl h-full"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(128,0,0,0.1) 0%, rgba(128,0,0,0.05) 100%)',
                  border: '1px solid rgba(128,0,0,0.1)',
                }}
              >
                <TrendingUp className="w-8 h-8 text-maroon mx-auto mb-2" />
                <div className="text-xl font-bold text-maroon mb-1">200+</div>
                <div className="text-sm text-gray-500 font-medium">Successful Valuations</div>
              </div>

              {/* 15+ Years */}
              <div
                className="p-4 rounded-xl h-full"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0.05) 100%)',
                  border: '1px solid rgba(212,175,55,0.2)',
                }}
              >
                <Award className="w-8 h-8 mx-auto mb-2" style={{ color: '#d4af37' }} />
                <div className="text-xl font-bold mb-1" style={{ color: '#d4af37' }}>
                  15+ Years
                </div>
                <div className="text-sm text-gray-500 font-medium">Industry Experience</div>
              </div>

              {/* 100% IRS */}
              <div
                className="p-4 rounded-xl h-full"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(46,125,50,0.1) 0%, rgba(46,125,50,0.05) 100%)',
                  border: '1px solid rgba(46,125,50,0.2)',
                }}
              >
                <ShieldCheck className="w-8 h-8 text-green-700 mx-auto mb-2" />
                <div className="text-xl font-bold text-green-700 mb-1">100%</div>
                <div className="text-sm text-gray-500 font-medium">IRS Compliant</div>
              </div>
            </div>

            <div className="text-center mt-4 pt-4 border-t">
              <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Trusted by startups to Fortune 500 companies across all industries
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Keyframes */}
      <style>{`
        @keyframes logoScrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes logoScrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
