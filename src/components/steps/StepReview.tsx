"use client";

import { useTax } from "@/context/TaxContext";
import { computeTax } from "@/lib/taxCalculations";

export default function StepReview() {
  const { data, nextStep, prevStep } = useTax();
  const result = computeTax(data);

  const isRefund = result.refundOrOwed >= 0;

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-[var(--foreground)]">
        Review your return
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        Here&apos;s a summary. You can go back to change anything.
      </p>

      {/* Refund / Owed highlight */}
      <div
        className={`mt-8 rounded-xl border-2 p-6 text-center ${
          isRefund
            ? "border-[var(--refund)] bg-green-50"
            : "border-[var(--owed)] bg-red-50"
        }`}
      >
        <p className="text-sm font-medium text-[var(--muted)]">
          {isRefund ? "Your estimated refund" : "Amount you owe"}
        </p>
        <p
          className={`text-4xl font-bold ${
            isRefund ? "text-[var(--refund)]" : "text-[var(--owed)]"
          }`}
        >
          ${Math.abs(result.refundOrOwed).toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>

      <div className="mt-8 space-y-4 rounded-lg border border-[var(--border)] bg-white p-6">
        <h2 className="font-semibold text-[var(--foreground)]">Summary</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-[var(--muted)]">Total income</dt>
            <dd>${result.totalIncome.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--muted)]">Deduction used</dt>
            <dd>${result.deductionUsed.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--muted)]">Taxable income</dt>
            <dd>${result.taxableIncome.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--muted)]">Income tax</dt>
            <dd>${result.incomeTax.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--muted)]">Credits</dt>
            <dd>-${result.totalCredits.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--muted)]">Tax after credits</dt>
            <dd>${result.taxAfterCredits.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between border-t pt-2 font-medium">
            <dt className="text-[var(--muted)]">Federal withholding</dt>
            <dd>${result.totalWithholding.toLocaleString()}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex gap-4">
        <button type="button" onClick={prevStep} className="btn-secondary">
          Back
        </button>
        <button type="button" onClick={nextStep} className="btn-primary">
          Continue to file
        </button>
      </div>
    </div>
  );
}
