// Simplified federal tax calculation (2024 tax year - Form 1040 style)
import type { TaxReturn, FilingStatus } from "./types";
import { STANDARD_DEDUCTION_2024 } from "./types";

// 2024 tax brackets (single, married joint, etc.) - 10%, 12%, 22%, 24%, 32%, 35%, 37%
const BRACKETS_2024: Record<FilingStatus, { limit: number; rate: number }[]> = {
  single: [
    { limit: 11_600, rate: 0.1 },
    { limit: 47_150, rate: 0.12 },
    { limit: 100_525, rate: 0.22 },
    { limit: 191_950, rate: 0.24 },
    { limit: 243_725, rate: 0.32 },
    { limit: 609_350, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
  married_joint: [
    { limit: 23_200, rate: 0.1 },
    { limit: 94_300, rate: 0.12 },
    { limit: 201_050, rate: 0.22 },
    { limit: 383_900, rate: 0.24 },
    { limit: 487_450, rate: 0.32 },
    { limit: 731_200, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
  married_separate: [
    { limit: 11_600, rate: 0.1 },
    { limit: 47_150, rate: 0.12 },
    { limit: 100_525, rate: 0.22 },
    { limit: 191_950, rate: 0.24 },
    { limit: 243_725, rate: 0.32 },
    { limit: 365_600, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
  head_of_household: [
    { limit: 16_550, rate: 0.1 },
    { limit: 63_100, rate: 0.12 },
    { limit: 100_500, rate: 0.22 },
    { limit: 191_950, rate: 0.24 },
    { limit: 243_700, rate: 0.32 },
    { limit: 609_350, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
  qualifying_widow: [
    { limit: 23_200, rate: 0.1 },
    { limit: 94_300, rate: 0.12 },
    { limit: 201_050, rate: 0.22 },
    { limit: 383_900, rate: 0.24 },
    { limit: 487_450, rate: 0.32 },
    { limit: 731_200, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
};

function taxFromBrackets(taxableIncome: number, status: FilingStatus): number {
  if (taxableIncome <= 0) return 0;
  const brackets = BRACKETS_2024[status];
  let tax = 0;
  let prevLimit = 0;
  for (const { limit, rate } of brackets) {
    const bracketSize = Math.min(taxableIncome, limit - prevLimit);
    if (bracketSize > 0) tax += bracketSize * rate;
    if (taxableIncome <= limit) break;
    prevLimit = limit;
  }
  return Math.round(tax * 100) / 100;
}

export function computeTax(returnData: TaxReturn): {
  totalIncome: number;
  agi: number;
  standardDeduction: number;
  itemizedDeduction: number;
  deductionUsed: number;
  taxableIncome: number;
  incomeTax: number;
  totalCredits: number;
  taxAfterCredits: number;
  totalWithholding: number;
  refundOrOwed: number;
} {
  const totalW2Wages =
    returnData.w2s.reduce((s, w) => s + w.wages, 0) +
    returnData.income1099.reduce((s, i) => s + i.amount, 0) +
    returnData.otherIncome.reduce((s, i) => s + i.amount, 0);

  const totalIncome = totalW2Wages;
  const agi = totalIncome; // Simplified: no above-the-line deductions applied to AGI here
  const standardDeduction = STANDARD_DEDUCTION_2024[returnData.filingStatus];
  const itemizedDeduction =
    returnData.deductions.charitableContributions +
    returnData.deductions.mortgageInterest +
    returnData.deductions.stateLocalTaxes +
    Math.max(
      0,
      returnData.deductions.medicalExpenses - Math.floor(agi * 0.075)
    );

  const deductionUsed = returnData.deductions.useStandardDeduction
    ? standardDeduction
    : Math.max(standardDeduction, itemizedDeduction);

  const taxableIncome = Math.max(0, agi - deductionUsed);
  const incomeTax = taxFromBrackets(taxableIncome, returnData.filingStatus);

  const childTaxCreditAmount = Math.min(
    returnData.credits.childTaxCredit * 2000,
    incomeTax
  );
  const totalCredits =
    childTaxCreditAmount +
    returnData.credits.earnedIncomeCredit +
    returnData.credits.educationCredits +
    returnData.credits.otherCredits;

  const taxAfterCredits = Math.max(0, incomeTax - totalCredits);
  const totalWithholding = returnData.w2s.reduce(
    (s, w) => s + w.federalWithholding,
    0
  );
  const refundOrOwed = totalWithholding - taxAfterCredits;

  return {
    totalIncome,
    agi,
    standardDeduction,
    itemizedDeduction,
    deductionUsed,
    taxableIncome,
    incomeTax,
    totalCredits,
    taxAfterCredits,
    totalWithholding,
    refundOrOwed,
  };
}

function iani(x: number): number {
  return Math.floor(x);
}
