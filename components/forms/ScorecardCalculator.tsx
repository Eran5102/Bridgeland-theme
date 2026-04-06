'use client';

import { useState, useCallback } from 'react';
import {
  ClipboardList,
  Calculator,
  BarChart3,
  PieChart,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import {
  calculateScorecard,
  DEFAULT_SCORECARD_FACTORS,
  FACTOR_DESCRIPTIONS,
  RATING_LABELS,
  type ScorecardResult,
} from '@/lib/calculators/scorecard';

function formatNumber(num: number): string {
  if (Math.abs(num) >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + 'M';
  }
  if (Math.abs(num) >= 1_000) {
    return (num / 1_000).toFixed(1) + 'K';
  }
  return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export default function ScorecardCalculator() {
  const [baseValuation, setBaseValuation] = useState('');
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [results, setResults] = useState<ScorecardResult | null>(null);
  const [error, setError] = useState('');

  const handleRatingChange = useCallback((factorId: string, value: string) => {
    setRatings((prev) => ({
      ...prev,
      [factorId]: parseInt(value, 10) || 0,
    }));
  }, []);

  const handleCalculate = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError('');

      const bv = parseFloat(baseValuation);
      if (!bv || bv <= 0) {
        setError('Please enter a valid base valuation.');
        return;
      }

      const factors = DEFAULT_SCORECARD_FACTORS
        .filter((f) => ratings[f.id] && ratings[f.id] > 0)
        .map((f) => ({
          ...f,
          rating: ratings[f.id],
        }));

      if (factors.length < 3) {
        setError('Please rate at least 3 factors to produce a result.');
        return;
      }

      try {
        const result = calculateScorecard({
          baseValuation: bv,
          factors,
        });
        setResults(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Calculation failed.');
      }
    },
    [baseValuation, ratings]
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-maroon px-6 py-4">
        <h3 className="flex items-center gap-2 text-xl font-bold text-white font-heading">
          <ClipboardList className="h-5 w-5" />
          Scorecard Valuation Calculator
        </h3>
      </div>

      <div className="p-6">
        <p className="mb-6 text-gray-600">
          The Scorecard Method compares your startup to market averages across key factors. Rate your
          company from 1 (well below average) to 5 (well above average) in each category.
        </p>

        <form onSubmit={handleCalculate} className="space-y-4">
          {/* Base Valuation */}
          <div>
            <label
              htmlFor="sc-base-valuation"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Base Pre-Money Valuation ($M)
            </label>
            <input
              id="sc-base-valuation"
              type="number"
              step="0.1"
              min="0"
              placeholder="5"
              value={baseValuation}
              onChange={(e) => setBaseValuation(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">Regional average pre-money valuation</p>
          </div>

          {/* Factor Cards */}
          {DEFAULT_SCORECARD_FACTORS.map((factor) => (
            <div
              key={factor.id}
              className="rounded-lg border border-gray-200 bg-gray-50 p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{factor.name}</p>
                  <p className="text-xs text-gray-500">
                    Weight: {(factor.weight * 100).toFixed(0)}%
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    {FACTOR_DESCRIPTIONS[factor.id]}
                  </p>
                </div>
                <div className="sm:w-48">
                  <select
                    value={ratings[factor.id] || ''}
                    onChange={(e) => handleRatingChange(factor.id, e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
                  >
                    <option value="">Rate 1-5</option>
                    {[1, 2, 3, 4, 5].map((r) => (
                      <option key={r} value={r}>
                        {r} - {RATING_LABELS[r]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}

          <button
            type="submit"
            className="w-full rounded-lg bg-maroon px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-maroon-dark focus:outline-none focus:ring-2 focus:ring-maroon/50"
          >
            <Calculator className="mr-2 inline-block h-5 w-5" />
            Calculate Valuation
          </button>
        </form>

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertTriangle className="mr-1 inline-block h-4 w-4" />
            {error}
          </div>
        )}

        {/* Results */}
        {results && (
          <div className="mt-8 border-t-2 border-maroon pt-6">
            <h4 className="mb-2 flex items-center gap-2 text-lg font-bold text-maroon">
              <CheckCircle2 className="h-5 w-5" />
              Scorecard Valuation Results
            </h4>
            <p className="mb-4 text-sm text-gray-500">
              Valuation based on comparative analysis across key factors:
            </p>

            {/* Result cards */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border-2 border-blue-500 bg-blue-50 p-4 text-center">
                <p className="text-sm font-medium text-blue-700">Base Valuation</p>
                <p className="text-2xl font-bold text-blue-700">
                  ${formatNumber(results.baseValuation)}M
                </p>
                <p className="text-xs text-gray-500">Market average</p>
              </div>
              <div
                className={`rounded-lg border-2 p-4 text-center ${
                  results.adjustmentPercent >= 0
                    ? 'border-emerald-600 bg-emerald-50'
                    : 'border-amber-500 bg-amber-50'
                }`}
              >
                <p
                  className={`text-sm font-medium ${
                    results.adjustmentPercent >= 0 ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  Adjustment
                </p>
                <p
                  className={`text-2xl font-bold ${
                    results.adjustmentPercent >= 0 ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {results.adjustmentPercent >= 0 ? '+' : ''}
                  {results.adjustmentPercent.toFixed(1)}%
                </p>
                <p className="text-xs text-gray-500">Factor-based</p>
              </div>
              <div className="rounded-lg border-2 border-maroon bg-maroon/5 p-4 text-center">
                <p className="text-sm font-medium text-maroon">Final Valuation</p>
                <p className="text-2xl font-bold text-maroon">
                  ${formatNumber(results.adjustedValuation)}M
                </p>
                <p className="text-xs text-gray-500">Adjusted value</p>
              </div>
            </div>

            {/* Confidence meter */}
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">Confidence Score</span>
                <span className="rounded-full bg-maroon px-2 py-0.5 text-xs font-bold text-white">
                  {results.confidenceScore.toFixed(0)}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-maroon transition-all duration-500"
                  style={{ width: `${results.confidenceScore}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Based on factor completion and rating consistency
              </p>
            </div>

            {/* Factor Breakdown */}
            <div>
              <h5 className="mb-3 flex items-center gap-2 text-sm font-bold text-maroon">
                <PieChart className="h-4 w-4" />
                Factor Breakdown
              </h5>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {results.factors.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                  >
                    <span className="text-sm capitalize text-gray-700">
                      {f.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs font-medium">
                        {f.rating}/5
                      </span>
                      <span className="text-xs text-gray-500">
                        ({(f.weight * 100).toFixed(0)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
