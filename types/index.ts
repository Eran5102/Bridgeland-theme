/* ==========================================================================
   Bridgeland Advisors - TypeScript Type Definitions
   ========================================================================== */

/* --------------------------------------------------------------------------
   Service Types
   -------------------------------------------------------------------------- */
export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  features: string[];
  benefits: string[];
  cta: {
    text: string;
    href: string;
  };
  order: number;
}

/* --------------------------------------------------------------------------
   Testimonial Types
   -------------------------------------------------------------------------- */
export interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  quote: string;
  rating: number;
  avatar?: string;
  featured: boolean;
}

/* --------------------------------------------------------------------------
   Process Step Types
   -------------------------------------------------------------------------- */
export interface ProcessStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
  duration?: string;
}

/* --------------------------------------------------------------------------
   FAQ Types
   -------------------------------------------------------------------------- */
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
  order: number;
}

export type FAQCategory =
  | "general"
  | "409a"
  | "pricing"
  | "process"
  | "compliance"
  | "technical";

/* --------------------------------------------------------------------------
   Article / Blog Types
   -------------------------------------------------------------------------- */
export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  category: ArticleCategory;
  tags: string[];
  featuredImage?: FeaturedImage;
  readTimeMinutes: number;
  published: boolean;
}

export interface Author {
  id: string;
  name: string;
  title: string;
  avatar?: string;
  bio?: string;
}

export interface FeaturedImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export type ArticleCategory =
  | "409a-valuations"
  | "business-valuations"
  | "equity-compensation"
  | "financial-advisory"
  | "industry-insights"
  | "regulatory-updates"
  | "case-studies";

/* --------------------------------------------------------------------------
   Client Logo Types
   -------------------------------------------------------------------------- */
export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  href?: string;
}

/* --------------------------------------------------------------------------
   Contact Form Types
   -------------------------------------------------------------------------- */
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company: string;
  companySize?: CompanySize;
  serviceInterest: ServiceInterest;
  message: string;
  howDidYouHear?: ReferralSource;
  agreeToTerms: boolean;
}

export type CompanySize =
  | "1-10"
  | "11-50"
  | "51-200"
  | "201-500"
  | "500+";

export type ServiceInterest =
  | "409a-valuation"
  | "business-valuation"
  | "financial-advisory"
  | "equity-compensation"
  | "portfolio-valuations"
  | "transaction-advisory"
  | "other";

export type ReferralSource =
  | "google"
  | "linkedin"
  | "referral"
  | "conference"
  | "blog"
  | "other";

/* --------------------------------------------------------------------------
   Calculator Types
   -------------------------------------------------------------------------- */
export interface CalculatorInputs {
  companyStage: CompanyStage;
  lastFundingRound?: FundingRound;
  totalFunding?: number;
  annualRevenue?: number;
  revenueGrowthRate?: number;
  employeeCount?: number;
  optionPoolSize?: number;
  lastValuation?: number;
  industry?: CalculatorIndustry;
  profitability: ProfitabilityStatus;
}

export interface CalculatorResult {
  estimatedFmv: {
    low: number;
    mid: number;
    high: number;
  };
  estimatedTimeline: string;
  estimatedCost: {
    low: number;
    high: number;
  };
  methodology: ValuationMethodology[];
  disclaimer: string;
}

export type CompanyStage =
  | "pre-seed"
  | "seed"
  | "series-a"
  | "series-b"
  | "series-c-plus"
  | "pre-ipo"
  | "bootstrapped";

export interface FundingRound {
  stage: string;
  amount: number;
  date: string;
  preMoneyValuation?: number;
}

export type CalculatorIndustry =
  | "saas"
  | "fintech"
  | "healthcare"
  | "biotech"
  | "e-commerce"
  | "marketplace"
  | "hardware"
  | "ai-ml"
  | "other";

export type ProfitabilityStatus =
  | "pre-revenue"
  | "revenue-pre-profit"
  | "profitable"
  | "highly-profitable";

export type ValuationMethodology =
  | "backsolve"
  | "opm"
  | "pwerm"
  | "dcf"
  | "market-comparable"
  | "asset-based";

/* --------------------------------------------------------------------------
   Navigation Types
   -------------------------------------------------------------------------- */
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  badge?: string;
}

/* --------------------------------------------------------------------------
   Team Member Types
   -------------------------------------------------------------------------- */
export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  linkedIn?: string;
  credentials?: string[];
  order: number;
}

/* --------------------------------------------------------------------------
   Pricing Types
   -------------------------------------------------------------------------- */
export interface PricingTier {
  id: string;
  name: string;
  description: string;
  priceRange: {
    low: number;
    high: number;
  };
  features: string[];
  recommended: boolean;
  cta: {
    text: string;
    href: string;
  };
}

/* --------------------------------------------------------------------------
   API Response Types
   -------------------------------------------------------------------------- */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: ApiError[];
}

export interface ApiError {
  field?: string;
  message: string;
  code: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasMore: boolean;
  };
}
