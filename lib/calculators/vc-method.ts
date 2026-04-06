/**
 * VC Method Calculation
 *
 * The Venture Capital Method calculates pre-money valuation by working
 * backward from expected exit value and required investor returns.
 *
 * Ported from Bridgeland WordPress theme: assets/js/calculators.js
 */

export interface VCMethodInput {
  /** Expected exit value in millions ($M) */
  exitValue: number;
  /** Time to exit in years */
  timeToExit: number;
  /** Target return multiple (e.g. 10 for 10x) */
  targetReturn: number;
  /** Investment amount in millions ($M) */
  investmentAmount: number;
}

export interface VCSensitivityScenario {
  scenario: string;
  exitValue: number;
  ownershipRequired: number;
  preMoney: number;
}

export interface VCMethodResult {
  /** Ownership percentage required to achieve target return */
  ownershipRequired: number;
  /** Current multiple: exit value / investment */
  currentMultiple: number;
  /** Pre-money valuation (implied company value before investment) */
  preMoney: number;
  /** Implied post-money valuation */
  impliedValuation: number;
  /** Annualized return as a percentage (IRR equivalent) */
  annualizedReturn: number;
  /** Required exit multiple to achieve target return */
  requiredMultiple: number;
  /** Sensitivity analysis scenarios */
  sensitivity: VCSensitivityScenario[];
}

export function calculateVCMethod(input: VCMethodInput): VCMethodResult {
  const { exitValue, timeToExit, targetReturn, investmentAmount } = input;

  if (exitValue <= 0 || investmentAmount <= 0 || targetReturn <= 0 || timeToExit <= 0) {
    throw new Error('All input values must be positive numbers.');
  }

  // Core VC method calculations (from calculators.js)
  const annualizedReturn = Math.pow(targetReturn, 1 / timeToExit) - 1;
  const requiredMultiple = Math.pow(1 + annualizedReturn, timeToExit);
  const requiredExitValue = investmentAmount * requiredMultiple;
  const ownershipRequired = (requiredExitValue / exitValue) * 100;
  const currentMultiple = exitValue / investmentAmount;
  const impliedValuation = investmentAmount / (ownershipRequired / 100) - investmentAmount;
  const preMoney = impliedValuation;

  // Sensitivity analysis: Conservative (-20%), Base, Optimistic (+20%)
  const scenarios: Array<{ label: string; adjustment: number }> = [
    { label: 'Conservative', adjustment: -0.2 },
    { label: 'Base Case', adjustment: 0 },
    { label: 'Optimistic', adjustment: 0.2 },
  ];

  const sensitivity: VCSensitivityScenario[] = scenarios.map(({ label, adjustment }) => {
    const adjustedExit = exitValue * (1 + adjustment);
    const ownership = (investmentAmount * targetReturn / adjustedExit) * 100;
    return {
      scenario: label,
      exitValue: adjustedExit,
      ownershipRequired: ownership,
      preMoney: investmentAmount / (ownership / 100) - investmentAmount,
    };
  });

  return {
    ownershipRequired,
    currentMultiple,
    preMoney,
    impliedValuation,
    annualizedReturn: annualizedReturn * 100,
    requiredMultiple,
    sensitivity,
  };
}
