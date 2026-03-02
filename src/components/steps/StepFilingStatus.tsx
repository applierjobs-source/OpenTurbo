"use client";

import { useTax } from "@/context/TaxContext";
import type { FilingStatus } from "@/lib/types";

const OPTIONS: { value: FilingStatus; label: string; description: string }[] = [
  {
    value: "single",
    label: "Single",
    description: "Unmarried or legally separated",
  },
  {
    value: "married_joint",
    label: "Married filing jointly",
    description: "Married and filing with your spouse",
  },
  {
    value: "married_separate",
    label: "Married filing separately",
    description: "Married but filing separate returns",
  },
  {
    value: "head_of_household",
    label: "Head of household",
    description: "Unmarried with qualifying dependents",
  },
  {
    value: "qualifying_widow",
    label: "Qualifying surviving spouse",
    description: "Spouse died within last 2 years with dependent",
  },
];

export default function StepFilingStatus() {
  const { data, setFilingStatus, nextStep, prevStep } = useTax();

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-[var(--foreground)]">
        What&apos;s your filing status?
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        This affects your standard deduction and tax brackets.
      </p>
      <div className="mt-8 space-y-3">
        {OPTIONS.map((opt) => (
          <label
            key={opt.value}
            className={`flex cursor-pointer items-start gap-4 rounded-lg border-2 p-4 transition-colors ${
              data.filingStatus === opt.value
                ? "border-[var(--primary)] bg-[var(--primary-light)]/50"
                : "border-[var(--border)] bg-white hover:border-[var(--muted)]"
            }`}
          >
            <input
              type="radio"
              name="filingStatus"
              value={opt.value}
              checked={data.filingStatus === opt.value}
              onChange={() => setFilingStatus(opt.value)}
              className="mt-1 h-4 w-4 accent-[var(--primary)]"
            />
            <div>
              <span className="font-medium text-[var(--foreground)]">
                {opt.label}
              </span>
              <p className="text-sm text-[var(--muted)]">{opt.description}</p>
            </div>
          </label>
        ))}
      </div>
      <div className="mt-8 flex gap-4">
        <button type="button" onClick={prevStep} className="btn-secondary">
          Back
        </button>
        <button type="button" onClick={nextStep} className="btn-primary">
          Continue
        </button>
      </div>
    </div>
  );
}
