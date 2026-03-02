"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type {
  TaxReturn,
  PersonalInfo,
  FilingStatus,
  W2Income,
  Income1099,
  OtherIncome,
  Deductions,
  Credits,
} from "@/lib/types";
import { DEFAULT_DEDUCTIONS, DEFAULT_CREDITS } from "@/lib/types";

const emptyPersonal: PersonalInfo = {
  firstName: "",
  lastName: "",
  ssn: "",
  dateOfBirth: "",
  address: "",
  city: "",
  state: "",
  zip: "",
};

const initialReturn: TaxReturn = {
  taxYear: new Date().getFullYear() - 1,
  filingStatus: "single",
  personalInfo: emptyPersonal,
  w2s: [],
  income1099: [],
  otherIncome: [],
  deductions: { ...DEFAULT_DEDUCTIONS },
  credits: { ...DEFAULT_CREDITS },
};

type StepId =
  | "welcome"
  | "personal"
  | "filing-status"
  | "income"
  | "deductions"
  | "credits"
  | "review"
  | "complete";

const STEPS: StepId[] = [
  "welcome",
  "personal",
  "filing-status",
  "income",
  "deductions",
  "credits",
  "review",
  "complete",
];

type TaxContextType = {
  data: TaxReturn;
  step: StepId;
  setStep: (s: StepId) => void;
  nextStep: () => void;
  prevStep: () => void;
  updatePersonal: (p: Partial<PersonalInfo>) => void;
  setFilingStatus: (s: FilingStatus) => void;
  addW2: (w: Omit<W2Income, "id">) => void;
  updateW2: (id: string, w: Partial<W2Income>) => void;
  removeW2: (id: string) => void;
  add1099: (w: Omit<Income1099, "id">) => void;
  update1099: (id: string, w: Partial<Income1099>) => void;
  remove1099: (id: string) => void;
  addOtherIncome: (o: Omit<OtherIncome, "id">) => void;
  removeOtherIncome: (id: string) => void;
  updateDeductions: (d: Partial<Deductions>) => void;
  updateCredits: (c: Partial<Credits>) => void;
  reset: () => void;
};

const TaxContext = createContext<TaxContextType | null>(null);

export function TaxProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<TaxReturn>(initialReturn);
  const [step, setStepState] = useState<StepId>("welcome");

  const setStep = useCallback((s: StepId) => setStepState(s), []);
  const nextStep = useCallback(() => {
    const i = STEPS.indexOf(step);
    if (i < STEPS.length - 1) setStepState(STEPS[i + 1]);
  }, [step]);
  const prevStep = useCallback(() => {
    const i = STEPS.indexOf(step);
    if (i > 0) setStepState(STEPS[i - 1]);
  }, [step]);

  const updatePersonal = useCallback((p: Partial<PersonalInfo>) => {
    setData((d) => ({
      ...d,
      personalInfo: { ...d.personalInfo, ...p },
    }));
  }, []);

  const setFilingStatus = useCallback((s: FilingStatus) => {
    setData((d) => ({ ...d, filingStatus: s }));
  }, []);

  const addW2 = useCallback((w: Omit<W2Income, "id">) => {
    setData((d) => ({
      ...d,
      w2s: [...d.w2s, { ...w, id: crypto.randomUUID() }],
    }));
  }, []);
  const updateW2 = useCallback((id: string, w: Partial<W2Income>) => {
    setData((d) => ({
      ...d,
      w2s: d.w2s.map((x) => (x.id === id ? { ...x, ...w } : x)),
    }));
  }, []);
  const removeW2 = useCallback((id: string) => {
    setData((d) => ({ ...d, w2s: d.w2s.filter((x) => x.id !== id) }));
  }, []);

  const add1099 = useCallback((w: Omit<Income1099, "id">) => {
    setData((d) => ({
      ...d,
      income1099: [...d.income1099, { ...w, id: crypto.randomUUID() }],
    }));
  }, []);
  const update1099 = useCallback((id: string, w: Partial<Income1099>) => {
    setData((d) => ({
      ...d,
      income1099: d.income1099.map((x) => (x.id === id ? { ...x, ...w } : x)),
    }));
  }, []);
  const remove1099 = useCallback((id: string) => {
    setData((d) => ({
      ...d,
      income1099: d.income1099.filter((x) => x.id !== id),
    }));
  }, []);

  const addOtherIncome = useCallback((o: Omit<OtherIncome, "id">) => {
    setData((d) => ({
      ...d,
      otherIncome: [...d.otherIncome, { ...o, id: crypto.randomUUID() }],
    }));
  }, []);
  const removeOtherIncome = useCallback((id: string) => {
    setData((d) => ({
      ...d,
      otherIncome: d.otherIncome.filter((x) => x.id !== id),
    }));
  }, []);

  const updateDeductions = useCallback((d: Partial<Deductions>) => {
    setData((prev) => ({
      ...prev,
      deductions: { ...prev.deductions, ...d },
    }));
  }, []);
  const updateCredits = useCallback((c: Partial<Credits>) => {
    setData((prev) => ({
      ...prev,
      credits: { ...prev.credits, ...c },
    }));
  }, []);

  const reset = useCallback(() => {
    setData(initialReturn);
    setStepState("welcome");
  }, []);

  const value: TaxContextType = {
    data,
    step,
    setStep,
    nextStep,
    prevStep,
    updatePersonal,
    setFilingStatus,
    addW2,
    updateW2,
    removeW2,
    add1099,
    update1099,
    remove1099,
    addOtherIncome,
    removeOtherIncome,
    updateDeductions,
    updateCredits,
    reset,
  };

  return (
    <TaxContext.Provider value={value}>{children}</TaxContext.Provider>
  );
}

export function useTax() {
  const ctx = useContext(TaxContext);
  if (!ctx) throw new Error("useTax must be used within TaxProvider");
  return ctx;
}

export { STEPS, type StepId };
