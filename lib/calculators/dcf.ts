/**
 * DCF (Discounted Cash Flow) Calculation
 *
 * Calculates enterprise value based on projected cash flows and terminal
 * value using the Gordon Growth Model for terminal value.
 *
 * Ported from Bridgeland WordPress theme: assets/js/calculators.js
 */

export interface DCFInput {
  /** Current year free cash flow in millions ($M) */
  initialCashFlow: number;
  /** Annual cash flow growth rate as a percentage */
  growthRate: number;
  /** WACC or required rate of return as a percentage */
  discountRate: number;
  /** Long-term growth rate as a percentage (must be < discountRate) */
  terminalGrowthRate: number;
  /** Number of explicit forecast years (5, 7, or 10) */
  projectionYears: number;
}

export interface CashFlowProjection {
  year: number;
  cashFlow: number;
  presentValue: number;
  cumulativePV: number;
}

export interface DCFResult {
  /** Present value of projected cash flows */
  presentValueOfCashFlows: number;
  /** Undiscounted terminal value */
  terminalValue: number;
  /** Present value of terminal value */
  terminalPV: number;
  /** Terminal year cash flow used for terminal value calculation */
  terminalCashFlow: number;
  /** Total enterprise value (PV of cash flows + PV of terminal value) */
  enterpriseValue: number;
  /** Year-by-year cash flow projections */
  cashFlows: CashFlowProjection[];
  /** Number of projection years */
  years: number;
  /** PV of cash flows as percentage of enterprise value */
  cashFlowPercentage: number;
  /** Terminal value as percentage of enterprise value */
  terminalPercentage: number;
}

export function calculateDCF(input: DCFInput): DCFResult {
  const {
    initialCashFlow,
    growthRate,
    discountRate,
    terminalGrowthRate,
    projectionYears,
  } = input;

  if (initialCashFlow <= 0) {
    throw new Error('Initial cash flow must be a positive number.');
  }
  if (discountRate <= 0) {
    throw new Error('Discount rate must be a positive number.');
  }
  if (discountRate <= terminalGrowthRate) {
    throw new Error(
      'Discount rate must be greater than the terminal growth rate for a valid terminal value.'
    );
  }

  const growthDecimal = growthRate / 100;
  const discountDecimal = discountRate / 100;
  const terminalGrowthDecimal = terminalGrowthRate / 100;

  let presentValueOfCashFlows = 0;
  const cashFlows: CashFlowProjection[] = [];

  // Calculate projected cash flows and present values
  for (let year = 1; year <= projectionYears; year++) {
    const cashFlow = initialCashFlow * Math.pow(1 + growthDecimal, year);
    const presentValue = cashFlow / Math.pow(1 + discountDecimal, year);
    presentValueOfCashFlows += presentValue;

    cashFlows.push({
      year,
      cashFlow,
      presentValue,
      cumulativePV: presentValueOfCashFlows,
    });
  }

  // Terminal value using Gordon Growth Model
  const lastYearCashFlow = cashFlows[projectionYears - 1].cashFlow;
  const terminalCashFlow = lastYearCashFlow * (1 + terminalGrowthDecimal);
  const terminalValue = terminalCashFlow / (discountDecimal - terminalGrowthDecimal);
  const terminalPV = terminalValue / Math.pow(1 + discountDecimal, projectionYears);

  const enterpriseValue = presentValueOfCashFlows + terminalPV;

  return {
    presentValueOfCashFlows,
    terminalValue,
    terminalPV,
    terminalCashFlow,
    enterpriseValue,
    cashFlows,
    years: projectionYears,
    cashFlowPercentage: (presentValueOfCashFlows / enterpriseValue) * 100,
    terminalPercentage: (terminalPV / enterpriseValue) * 100,
  };
}
