"use client";

import { useTax } from "@/context/TaxContext";

export default function StepCredits() {
  const { data, updateCredits, nextStep, prevStep } = useTax();
  const c = data.credits;

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-[var(--foreground)]">
        Tax credits
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        Credits reduce your tax dollar-for-dollar. Enter what applies to you.
      </p>

      <div className="mt-8 space-y-6">
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Number of qualifying children (Child Tax Credit — up to $2,000 per child)
          </label>
          <input
            type="number"
            min={0}
            max={10}
            className="input-field w-24"
            value={c.childTaxCredit || ""}
            onChange={(e) =>
              updateCredits({
                childTaxCredit: Math.max(0, parseInt(e.target.value, 10) || 0),
              })
            }
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Earned Income Credit amount (if you qualify)
          </label>
          <input
            type="number"
            min={0}
            className="input-field w-40"
            value={c.earnedIncomeCredit || ""}
            onChange={(e) =>
              updateCredits({
                earnedIncomeCredit: Math.max(0, Number(e.target.value) || 0),
              })
            }
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Education credits
          </label>
          <input
            type="number"
            min={0}
            className="input-field w-40"
            value={c.educationCredits || ""}
            onChange={(e) =>
              updateCredits({
                educationCredits: Math.max(0, Number(e.target.value) || 0),
              })
            }
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Other credits
          </label>
          <input
            type="number"
            min={0}
            className="input-field w-40"
            value={c.otherCredits || ""}
            onChange={(e) =>
              updateCredits({
                otherCredits: Math.max(0, Number(e.target.value) || 0),
              })
            }
          />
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
