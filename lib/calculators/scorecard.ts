/**
 * Scorecard Method Calculation
 *
 * The Scorecard Method compares a startup to market averages across key
 * factors to determine relative valuation. Each factor has a weight and
 * a rating (1-5), where 3 is average. The rating adjusts the base
 * valuation from -50% to +50% per factor based on its weight.
 *
 * Ported from Bridgeland WordPress theme: assets/js/calculators.js
 */

export interface ScorecardFactor {
  /** Factor identifier (e.g. 'management_team') */
  id: string;
  /** Display name */
  name: string;
  /** Weight as a decimal (e.g. 0.30 for 30%) */
  weight: number;
  /** Rating from 1-5 (3 = average) */
  rating: number;
}

export interface ScorecardInput {
  /** Regional average pre-money valuation in millions ($M) */
  baseValuation: number;
  /** Factor ratings */
  factors: ScorecardFactor[];
}

export interface ScorecardFactorResult {
  id: string;
  name: string;
  weight: number;
  rating: number;
  /** Individual factor's contribution to the total adjustment */
  adjustment: number;
}

export interface ScorecardResult {
  /** Base (market average) valuation */
  baseValuation: number;
  /** Final adjusted valuation */
  adjustedValuation: number;
  /** Total adjustment as a percentage */
  adjustmentPercent: number;
  /** Total adjustment as a decimal multiplier */
  totalAdjustment: number;
  /** Individual factor breakdowns */
  factors: ScorecardFactorResult[];
  /** Confidence score based on completion (0-100) */
  confidenceScore: number;
}

/** Default scorecard factors with standard weights */
export const DEFAULT_SCORECARD_FACTORS: Omit<ScorecardFactor, 'rating'>[] = [
  { id: 'management_team', name: 'Management Team', weight: 0.30 },
  { id: 'market_size', name: 'Market Size', weight: 0.25 },
  { id: 'product_technology', name: 'Product/Technology', weight: 0.15 },
  { id: 'competitive_environment', name: 'Competitive Environment', weight: 0.10 },
  { id: 'marketing_sales', name: 'Marketing/Sales', weight: 0.10 },
  { id: 'additional_factors', name: 'Additional Factors', weight: 0.10 },
];

/** Descriptions for each factor */
export const FACTOR_DESCRIPTIONS: Record<string, string> = {
  management_team: 'Experience, track record, and team completeness',
  market_size: 'Total addressable market and growth potential',
  product_technology: 'Innovation, IP, and competitive advantage',
  competitive_environment: 'Market position and differentiation',
  marketing_sales: 'Go-to-market strategy and traction',
  additional_factors: 'Partnerships, funding needs, exit strategy',
};

/** Rating labels */
export const RATING_LABELS: Record<number, string> = {
  1: 'Well Below Average',
  2: 'Below Average',
  3: 'Average',
  4: 'Above Average',
  5: 'Well Above Average',
};

export function calculateScorecard(input: ScorecardInput): ScorecardResult {
  const { baseValuation, factors } = input;

  if (baseValuation <= 0) {
    throw new Error('Base valuation must be a positive number.');
  }

  const ratedFactors = factors.filter((f) => f.rating > 0);

  if (ratedFactors.length < 3) {
    throw new Error('At least 3 factors must be rated to produce a result.');
  }

  let totalAdjustment = 0;
  const factorResults: ScorecardFactorResult[] = [];

  for (const factor of ratedFactors) {
    // Calculate adjustment: rating 1-5 maps to -50% to +50%, scaled by weight
    // (rating - 3) / 2 gives: 1 -> -1, 2 -> -0.5, 3 -> 0, 4 -> 0.5, 5 -> 1
    // Multiply by weight to get the weighted contribution
    const adjustment = ((factor.rating - 3) / 2) * factor.weight;
    totalAdjustment += adjustment;

    factorResults.push({
      id: factor.id,
      name: factor.name,
      weight: factor.weight,
      rating: factor.rating,
      adjustment,
    });
  }

  const adjustedValuation = baseValuation * (1 + totalAdjustment);
  const adjustmentPercent = totalAdjustment * 100;

  // Confidence score based on factor completion (6 total default factors)
  const completionRate = ratedFactors.length / 6;
  const confidenceScore = Math.min(completionRate * 100, 100);

  return {
    baseValuation,
    adjustedValuation,
    adjustmentPercent,
    totalAdjustment,
    factors: factorResults,
    confidenceScore,
  };
}
