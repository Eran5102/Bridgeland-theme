'use client';

import { useState, useCallback } from 'react';
import { Rocket, Calculator, TrendingUp, PieChart, BarChart3, AlertTriangle } from 'lucide-react';
import { calculateVCMethod, type VCMethodResult } from '@/lib/calculators/vc-method';

function formatNumber(num: number): string {
  if (Math.abs(num) >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + 'M';
  }
  if (Math.abs(num) >= 1_000) {
    return (num / 1_000).toFixed(1) + 'K';
  }
  return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export default function VCMethodCalculator() {
  const [exitValue, setExitValue] = useState('');
  const [timeToExit, setTimeToExit] = useState('');
  const [targetReturn, setTargetReturn] = useState('');
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [results, setResults] = useState<VCMethodResult | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError('');

      const ev = parseFloat(exitValue);
      const tte = parseFloat(timeToExit);
      const tr = parseFloat(targetReturn);
      const ia = parseFloat(investmentAmount);

      if (!ev || !tte || !tr || !ia) {
        setError('Please fill in all fields with valid numbers.');
        return;
      }

      try {
        const result = calculateVCMethod({
          exitValue: ev,
          timeToExit: tte,
          targetReturn: tr,
          investmentAmount: ia,
        });
        setResults(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Calculation failed.');
      }
    },
    [exitValue, timeToExit, targetReturn, investmentAmount]
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-maroon px-6 py-4">
        <h3 className="flex items-center gap-2 text-xl font-bold text-white font-heading">
          <Rocket className="h-5 w-5" />
          VC Method Calculator
        </h3>
      </div>

      <div className="p-6">
        <p className="mb-6 text-gray-600">
          The VC Method calculates pre-money valuation by working backward from expected exit value
          and required investor returns. Enter your assumptions below for instant analysis.
        </p>

        {/* Form */}
        <form onSubmit={handleCalculate} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="vc-exit-value" className="mb-1 block text-sm font-medium text-gray-700">
              Expected Exit Value ($M)
            </label>
            <input
              id="vc-exit-value"
              type="number"
              step="0.1"
              min="0"
              placeholder="50"
              value={exitValue}
              onChange={(e) => setExitValue(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">Estimated company value at exit</p>
          </div>

          <div>
            <label htmlFor="vc-time-exit" className="mb-1 block text-sm font-medium text-gray-700">
              Time to Exit (Years)
            </label>
            <input
              id="vc-time-exit"
              type="number"
              step="0.5"
              min="0.5"
              max="15"
              placeholder="5"
              value={timeToExit}
              onChange={(e) => setTimeToExit(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">Expected years until exit event</p>
          </div>

          <div>
            <label htmlFor="vc-target-return" className="mb-1 block text-sm font-medium text-gray-700">
              Target Return Multiple
            </label>
            <input
              id="vc-target-return"
              type="number"
              step="0.5"
              min="1"
              placeholder="10"
              value={targetReturn}
              onChange={(e) => setTargetReturn(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">Required return multiple (e.g., 10x)</p>
          </div>

          <div>
            <label htmlFor="vc-investment" className="mb-1 block text-sm font-medium text-gray-700">
              Investment Amount ($M)
            </label>
            <input
              id="vc-investment"
              type="number"
              step="0.1"
              min="0"
              placeholder="2"
              value={investmentAmount}
              onChange={(e) => setInvestmentAmount(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
            <p className="mt-1 text-xs text-gray-500">Proposed investment size</p>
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
              VC Method Analysis Results
            </h4>
            <p className="mb-4 text-sm text-gray-500">
              Based on your inputs, here is the valuation analysis:
            </p>

            {/* Result cards */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border-2 border-maroon bg-maroon/5 p-4 text-center">
                <p className="text-sm font-medium text-maroon">Required Ownership</p>
                <p className="text-2xl font-bold text-maroon">
                  {results.ownershipRequired.toFixed(2)}%
                </p>
                <p className="text-xs text-gray-500">To achieve target return</p>
              </div>
              <div className="rounded-lg border-2 border-emerald-600 bg-emerald-50 p-4 text-center">
                <p className="text-sm font-medium text-emerald-700">Pre-Money Valuation</p>
                <p className="text-2xl font-bold text-emerald-700">
                  ${formatNumber(results.preMoney)}M
                </p>
                <p className="text-xs text-gray-500">Implied company value</p>
              </div>
              <div className="rounded-lg border-2 border-blue-500 bg-blue-50 p-4 text-center">
                <p className="text-sm font-medium text-blue-700">Current Multiple</p>
                <p className="text-2xl font-bold text-blue-700">
                  {results.currentMultiple.toFixed(2)}x
                </p>
                <p className="text-xs text-gray-500">Exit value / Investment</p>
              </div>
              <div className="rounded-lg border-2 border-amber-500 bg-amber-50 p-4 text-center">
                <p className="text-sm font-medium text-amber-700">Annualized Return</p>
                <p className="text-2xl font-bold text-amber-700">
                  {results.annualizedReturn.toFixed(1)}%
                </p>
                <p className="text-xs text-gray-500">IRR equivalent</p>
              </div>
            </div>

            {/* Analysis Summary */}
            <div className="mb-6 rounded-lg bg-gray-50 p-4">
              <h5 className="mb-3 flex items-center gap-2 text-sm font-bold text-maroon">
                <TrendingUp className="h-4 w-4" />
                Analysis Summary
              </h5>
              <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                <p>
                  <span className="font-semibold">Investment Impact:</span>{' '}
                  {results.ownershipRequired > 50
                    ? 'High dilution required'
                    : results.ownershipRequired > 25
                      ? 'Moderate dilution'
                      : 'Low dilution required'}
                </p>
                <p>
                  <span className="font-semibold">Return Feasibility:</span>{' '}
                  {results.currentMultiple >= results.requiredMultiple
                    ? 'Target return achievable'
                    : 'Target return challenging'}
                </p>
                <p>
                  <span className="font-semibold">Valuation Level:</span>{' '}
                  {results.preMoney > 10
                    ? 'High valuation'
                    : results.preMoney > 5
                      ? 'Moderate valuation'
                      : 'Conservative valuation'}
                </p>
                <p>
                  <span className="font-semibold">Risk Assessment:</span>{' '}
                  {results.annualizedReturn > 30
                    ? 'High risk/return'
                    : results.annualizedReturn > 20
                      ? 'Moderate risk'
                      : 'Conservative target'}
                </p>
              </div>
            </div>

            {/* Sensitivity Analysis Table */}
            <div>
              <h5 className="mb-3 flex items-center gap-2 text-sm font-bold text-maroon">
                <PieChart className="h-4 w-4" />
                Sensitivity Analysis
              </h5>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="px-3 py-2 font-semibold text-gray-700">Scenario</th>
                      <th className="px-3 py-2 font-semibold text-gray-700">Exit Value</th>
                      <th className="px-3 py-2 font-semibold text-gray-700">Ownership Req.</th>
                      <th className="px-3 py-2 font-semibold text-gray-700">Pre-Money</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.sensitivity.map((s) => (
                      <tr key={s.scenario} className="border-b last:border-b-0">
                        <td className="px-3 py-2 font-medium">{s.scenario}</td>
                        <td className="px-3 py-2">${formatNumber(s.exitValue)}M</td>
                        <td className="px-3 py-2">{s.ownershipRequired.toFixed(1)}%</td>
                        <td className="px-3 py-2">${formatNumber(s.preMoney)}M</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
