// OpenTurbo - Tax return data types (Form 1040 style)

export type FilingStatus =
  | "single"
  | "married_joint"
  | "married_separate"
  | "head_of_household"
  | "qualifying_widow";

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  ssn: string;
  dateOfBirth: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export interface W2Income {
  id: string;
  employer: string;
  ein: string;
  wages: number;
  federalWithholding: number;
  socialSecurityWages: number;
  socialSecurityWithholding: number;
  medicareWages: number;
  medicareWithholding: number;
}

export interface Income1099 {
  id: string;
  type: "1099-NEC" | "1099-INT" | "1099-DIV" | "1099-MISC" | "1099-G";
  payer: string;
  amount: number;
  description?: string;
}

export interface OtherIncome {
  id: string;
  description: string;
  amount: number;
}

export interface Deductions {
  useStandardDeduction: boolean;
  // Itemized (when useStandardDeduction is false)
  charitableContributions: number;
  mortgageInterest: number;
  stateLocalTaxes: number;
  medicalExpenses: number;
  // Above-the-line
  studentLoanInterest: number;
  iraDeduction: number;
}

export interface Credits {
  childTaxCredit: number; // number of qualifying children
  earnedIncomeCredit: number; // computed
  educationCredits: number;
  otherCredits: number;
}

export interface TaxReturn {
  taxYear: number;
  filingStatus: FilingStatus;
  personalInfo: PersonalInfo;
  w2s: W2Income[];
  income1099: Income1099[];
  otherIncome: OtherIncome[];
  deductions: Deductions;
  credits: Credits;
}

export const DEFAULT_DEDUCTIONS: Deductions = {
  useStandardDeduction: true,
  charitableContributions: 0,
  mortgageInterest: 0,
  stateLocalTaxes: 0,
  medicalExpenses: 0,
  studentLoanInterest: 0,
  iraDeduction: 0,
};

export const DEFAULT_CREDITS: Credits = {
  childTaxCredit: 0,
  earnedIncomeCredit: 0,
  educationCredits: 0,
  otherCredits: 0,
};

export const STANDARD_DEDUCTION_2024: Record<FilingStatus, number> = {
  single: 14_600,
  married_joint: 29_200,
  married_separate: 14_600,
  head_of_household: 21_900,
  qualifying_widow: 29_200,
};
