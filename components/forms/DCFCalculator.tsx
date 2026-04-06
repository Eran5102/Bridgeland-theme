'use client';

import { useState, useCallback } from 'react';
import {
  TrendingUp,
  Calculator,
  BarChart3,
  PieChart,
  Table,
  AlertTriangle,
} from 'lucide-react';
import { calculateDCF, type DCFResult } from '@/lib/calculators/dcf';

function formatNumber(num: number): string {
  if (Math.abs(num) >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + 'M';
  }
  if (Math.abs(num) >= 1_000) {
    return (num / 1_000).toFixed(1) + 'K';
  }
  return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export default function DCFCalculator() {
  const [initialCashFlow, setInitialCashFlow] = useState('');
  const [growthRate, setGrowthRate] = useState('');
  const [discountRate, setDiscountRate] = useState('');
  const [terminalGrowth, setTerminalGrowth] = useState('');
  const [projectionYears, setProjectionYears] = useState('5');
  const [results, setResults] = useState<DCFResult | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError('');

      const icf = parseFloat(initialCashFlow);
      const gr = parseFloat(growthRate);
      const dr = parseFloat(discountRate);
      const tg = parseFloat(terminalGrowth);
      const py = parseInt(projectionYears, 10);

      if (isNaN(icf) || isNaN(gr) || isNaN(dr) || isNaN(tg)) {
        setError('Please fill in all fields with valid numbers.');
        return;
      }

      if (icf <= 0) {
        setError('Initial cash flow must be positive.');
        return;
      }

      if (dr <= tg) {
        setError('Discount rate must be greater than terminal growth rate.');
        return;
      }

      try {
        const result = calculateDCF({
          initialCashFlow: icf,
          growthRate: gr,
          discountRate: dr,
          terminalGrowthRate: tg,
          projectionYears: py,
        });
        setResults(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Calculation failed.');
      }
    },
    [initialCashFlow, growthRate, discountRate, terminalGrowth, projectionYears]
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-maroon px-6 py-4">
        <h3 className="flex items-center gap-2 text-xl font-bold text-white font-heading">
          <TrendingUp className="h-5 w-5" />
          DCF Calculator
        </h3>
      </div>

      <div className="p-6">
        <p className="mb-6 text-gray-600">
          Discounted Cash Flow analysis calculates enterprise value based on projected cash flows and
          terminal value. Enter your financial projections and assumptions below.
        </p>

        {/* Form */}
        <form onSubmit={handleCalculate} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="dcf-cash-flow"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Initial Cash Flow ($M)
            </label>
            <input
              id="dcf-cash-flow"
              type="number"
              step="0.1"
              min="0"
              placeholder="1"
              value={initialCashFlow}
              onChange={(e) => setInitialCashFlow(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">Current year free cash flow</p>
          </div>

          <div>
            <label
              htmlFor="dcf-growth-rate"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Growth Rate (%)
            </label>
            <input
              id="dcf-growth-rate"
              type="number"
              step="0.5"
              min="0"
              max="100"
              placeholder="25"
              value={growthRate}
              onChange={(e) => setGrowthRate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">Annual cash flow growth rate</p>
          </div>

          <div>
            <label
              htmlFor="dcf-discount-rate"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Discount Rate (%)
            </label>
            <input
              id="dcf-discount-rate"
              type="number"
              step="0.5"
              min="0"
              max="50"
              placeholder="15"
              value={discountRate}
              onChange={(e) => setDiscountRate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">WACC or required rate of return</p>
          </div>

          <div>
            <label
              htmlFor="dcf-terminal-growth"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Terminal Growth Rate (%)
            </label>
            <input
              id="dcf-terminal-growth"
              type="number"
              step="0.5"
              min="0"
              max="10"
              placeholder="3"
              value={terminalGrowth}
              onChange={(e) => setTerminalGrowth(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">Long-term growth rate</p>
          </div>

          <div>
            <label
              htmlFor="dcf-projection-years"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Projection Period (Years)
            </label>
            <select
              id="dcf-projection-years"
              value={projectionYears}
              onChange={(e) => setProjectionYears(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            >
              <option value="5">5 Years</option>
              <option value="7">7 Years</option>
              <option value="10">10 Years</option>
            </select>
            <p className="mt-1 text-xs text-gray-500">Explicit forecast period</p>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full rounded-lg bg-maroon px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-maroon-dark focus:outline-none focus:ring-2 focus:ring-maroon/50"
            >
              <Calculator className="mr-2 inline-block h-5 w-5" />
              Calculate Valuation
            </button>
          </div>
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
              <BarChart3 className="h-5 w-5" />
              DCF Valuation Results
            </h4>
            <p className="mb-4 text-sm text-gray-500">
              Enterprise value based on discounted cash flow analysis:
            </p>

            {/* Result cards */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border-2 border-emerald-600 bg-emerald-50 p-4 text-center">
                <p className="text-sm font-medium text-emerald-700">PV of Cash Flows</p>
                <p className="text-2xl font-bold text-emerald-700">
                  ${formatNumber(results.presentValueOfCashFlows)}M
                </p>
                <p className="text-xs text-gray-500">{results.years}-year projection</p>
              </div>
              <div className="rounded-lg border-2 border-blue-500 bg-blue-50 p-4 text-center">
                <p className="text-sm font-medium text-blue-700">Terminal Value PV</p>
                <p className="text-2xl font-bold text-blue-700">
                  ${formatNumber(results.terminalPV)}M
                </p>
                <p className="text-xs text-gray-500">Residual value</p>
              </div>
              <div className="rounded-lg border-2 border-maroon bg-maroon/5 p-4 text-center">
                <p className="text-sm font-medium text-maroon">Enterprise Value</p>
                <p className="text-2xl font-bold text-maroon">
                  ${formatNumber(results.enterpriseValue)}M
                </p>
                <p className="text-xs text-gray-500">Total valuation</p>
              </div>
            </div>

            {/* Value Composition Bar */}
            <div className="mb-6">
              <h5 className="mb-3 flex items-center gap-2 text-sm font-bold text-maroon">
                <PieChart className="h-4 w-4" />
                Value Composition
              </h5>
              <div className="flex h-5 w-full overflow-hidden rounded-full">
                <div
                  className="bg-emerald-500 transition-all duration-500"
                  style={{ width: `${results.cashFlowPercentage}%` }}
                />
                <div
                  className="bg-blue-500 transition-all duration-500"
                  style={{ width: `${results.terminalPercentage}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-gray-500">
                <span>PV of Cash Flows: {results.cashFlowPercentage.toFixed(1)}%</span>
                <span>Terminal Value: {results.terminalPercentage.toFixed(1)}%</span>
              </div>
            </div>

            {/* Cash Flow Projection Table */}
            <div>
              <h5 className="mb-3 flex items-center gap-2 text-sm font-bold text-maroon">
                <Table className="h-4 w-4" />
                Cash Flow Projection
              </h5>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b bg-maroon/5">
                      <th className="px-3 py-2 font-semibold text-maroon">Year</th>
                      <th className="px-3 py-2 font-semibold text-maroon">Cash Flow</th>
                      <th className="px-3 py-2 font-semibold text-maroon">Present Value</th>
                      <th className="px-3 py-2 font-semibold text-maroon">Cumulative PV</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.cashFlows.map((cf) => (
                      <tr key={cf.year} className="border-b last:border-b-0">
                        <td className="px-3 py-2">{cf.year}</td>
                        <td className="px-3 py-2">${formatNumber(cf.cashFlow)}M</td>
                        <td className="px-3 py-2">${formatNumber(cf.presentValue)}M</td>
                        <td className="px-3 py-2">${formatNumber(cf.cumulativePV)}M</td>
                      </tr>
                    ))}
                    <tr className="border-t-2 border-amber-400 bg-amber-50 font-semibold">
                      <td className="px-3 py-2">Terminal</td>
                      <td className="px-3 py-2">${formatNumber(results.terminalValue)}M</td>
                      <td className="px-3 py-2">${formatNumber(results.terminalPV)}M</td>
                      <td className="px-3 py-2">${formatNumber(results.enterpriseValue)}M</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sensitivity note */}
            <div className="mt-6 rounded-lg bg-gray-50 p-4">
              <h5 className="mb-2 text-sm font-bold text-maroon">Sensitivity Ranges</h5>
              <p className="text-xs text-gray-600">
                Valuation ranges based on +/-2% discount rate and +/-5% growth rate variations.
                Professional analysis would include complete sensitivity matrices. Contact our team
                for a comprehensive valuation.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
