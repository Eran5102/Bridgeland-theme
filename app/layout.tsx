import type { Metadata } from "next";
import { Source_Serif_4, Source_Sans_3, Inter } from "next/font/google";
import "./globals.css";

/* --------------------------------------------------------------------------
   Font Configuration
   -------------------------------------------------------------------------- */
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-serif",
  weight: ["400", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
  weight: ["300", "400", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/* --------------------------------------------------------------------------
   Metadata
   -------------------------------------------------------------------------- */
const siteUrl = "https://www.bridgeland-advisors.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Bridgeland Advisors - Expert 409A Valuations & Financial Advisory",
    template: "%s | Bridgeland Advisors",
  },
  description:
    "Bridgeland Advisors provides expert 409A valuations, financial advisory, and business valuation services. Trusted by startups and growth-stage companies nationwide.",
  keywords: [
    "409A valuation",
    "business valuation",
    "financial advisory",
    "startup valuation",
    "equity compensation",
    "fair market value",
    "Bridgeland Advisors",
  ],
  authors: [{ name: "Bridgeland Advisors" }],
  creator: "Bridgeland Advisors",
  publisher: "Bridgeland Advisors",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Bridgeland Advisors",
    title:
      "Bridgeland Advisors - Expert 409A Valuations & Financial Advisory",
    description:
      "Trusted 409A valuations and financial advisory services for startups and growth-stage companies. IRS-defensible reports delivered on time.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bridgeland Advisors - Expert 409A Valuations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Bridgeland Advisors - Expert 409A Valuations & Financial Advisory",
    description:
      "Trusted 409A valuations and financial advisory services for startups and growth-stage companies.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

/* --------------------------------------------------------------------------
   Organization JSON-LD Schema
   -------------------------------------------------------------------------- */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Bridgeland Advisors",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    "Expert 409A valuations and financial advisory services for startups and growth-stage companies.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "US",
  },
  sameAs: ["https://www.linkedin.com/company/bridgeland-advisors"],
  serviceType: [
    "409A Valuation",
    "Business Valuation",
    "Financial Advisory",
    "Equity Compensation Consulting",
  ],
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  priceRange: "$$",
};

/* --------------------------------------------------------------------------
   Root Layout
   -------------------------------------------------------------------------- */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${sourceSans.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        {/* Calendly widget CSS */}
        <link
          href="https://assets.calendly.com/assets/external/widget.css"
          rel="stylesheet"
        />

        {/* Organization JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
      </head>
      <body className="font-body min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
