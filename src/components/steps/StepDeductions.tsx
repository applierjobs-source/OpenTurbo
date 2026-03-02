"use client";

import { useTax } from "@/context/TaxContext";

export default function StepDeductions() {
  const { data, updateDeductions, nextStep, prevStep } = useTax();
  const d = data.deductions;

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-[var(--foreground)]">
        Deductions
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        Choose standard deduction (most people) or itemize if you have more.
      </p>

      <div className="mt-8 space-y-6">
        <label className="flex items-center gap-3">
          <input
            type="radio"
            name="deductionType"
            checked={d.useStandardDeduction}
            onChange={() => updateDeductions({ useStandardDeduction: true })}
            className="h-4 w-4 accent-[var(--primary)]"
          />
          <span className="font-medium">Standard deduction (recommended)</span>
        </label>
        <label className="flex items-center gap-3">
          <input
            type="radio"
            name="deductionType"
            checked={!d.useStandardDeduction}
            onChange={() => updateDeductions({ useStandardDeduction: false })}
            className="h-4 w-4 accent-[var(--primary)]"
          />
          <span className="font-medium">Itemize deductions</span>
        </label>

        {!d.useStandardDeduction && (
          <div className="ml-7 space-y-4 rounded-lg border border-[var(--border)] bg-[var(--primary-light)]/20 p-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Charitable contributions</label>
              <input
                type="number"
                className="input-field"
                value={d.charitableContributions || ""}
                onChange={(e) =>
                  updateDeductions({
                    charitableContributions: Number(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Mortgage interest</label>
              <input
                type="number"
                className="input-field"
                value={d.mortgageInterest || ""}
                onChange={(e) =>
                  updateDeductions({
                    mortgageInterest: Number(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">State and local taxes (SALT)</label>
              <input
                type="number"
                className="input-field"
                value={d.stateLocalTaxes || ""}
                onChange={(e) =>
                  updateDeductions({
                    stateLocalTaxes: Number(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Medical expenses</label>
              <input
                type="number"
                className="input-field"
                value={d.medicalExpenses || ""}
                onChange={(e) =>
                  updateDeductions({
                    medicalExpenses: Number(e.target.value) || 0,
                  })
                }
              />
            </div>
          </div>
        )}

        <div className="rounded-lg border border-[var(--border)] bg-white p-4">
          <h3 className="font-medium text-[var(--foreground)]">Above-the-line deductions</h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className="mb-1 block text-sm">Student loan interest</label>
              <input
                type="number"
                className="input-field"
                value={d.studentLoanInterest || ""}
                onChange={(e) =>
                  updateDeductions({
                    studentLoanInterest: Number(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div>
              <label className="mb-1 block text-sm">IRA deduction</label>
              <input
                type="number"
                className="input-field"
                value={d.iraDeduction || ""}
                onChange={(e) =>
                  updateDeductions({
                    iraDeduction: Number(e.target.value) || 0,
                  })
                }
              />
            </div>
          </div>
        </div>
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
