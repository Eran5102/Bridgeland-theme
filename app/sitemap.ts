import type { MetadataRoute } from "next";

const BASE_URL = "https://www.bridgeland-advisors.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    // Core pages
    { url: BASE_URL, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },

    // Service pages
    { url: `${BASE_URL}/409a-valuation`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/company-valuation`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/digital-asset-valuation`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/waterfall-analysis`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/transfer-pricing-studies`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/term-sheet-negotiation`, lastModified, changeFrequency: "monthly", priority: 0.8 },

    // Resource pages
    { url: `${BASE_URL}/calculators`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/faq`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/resources`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/insights`, lastModified, changeFrequency: "weekly", priority: 0.7 },

    // Blog articles
    { url: `${BASE_URL}/insights/409a-after-safe`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/insights/pre-seed-409a-first-option-grant`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/insights/409a-israeli-startups`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/insights/409a-valuation-cost`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/insights/options-without-valid-409a`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/insights/2025-409a-valuation-changes`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/insights/2025-sec-updates-private-markets`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/insights/2025-startup-valuation-outlook`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/insights/ai-impact-startup-valuations`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/insights/advanced-dcf-modeling-tech-startups`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/insights/series-a-fundraising-strategies-2025`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/insights/exit-waterfall-50m-acquisition-case-study`, lastModified, changeFrequency: "monthly", priority: 0.6 },

    // Legal pages
    { url: `${BASE_URL}/privacy-policy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/terms-of-service`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/article-disclaimer`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
