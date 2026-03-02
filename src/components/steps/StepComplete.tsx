"use client";

import { useTax } from "@/context/TaxContext";
import { computeTax } from "@/lib/taxCalculations";
import Link from "next/link";

export default function StepComplete() {
  const { data, reset } = useTax();
  const result = computeTax(data);
  const isRefund = result.refundOrOwed >= 0;

  return (
    <div className="py-4 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--success)] text-3xl text-white">
        ✓
      </div>
      <h1 className="text-2xl font-bold text-[var(--foreground)]">
        Your return is ready
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        This is a simulation. In a real app you would e-file or print here.
      </p>

      <div
        className={`mx-auto mt-8 max-w-sm rounded-xl border-2 p-6 ${
          isRefund
            ? "border-[var(--refund)] bg-green-50"
            : "border-[var(--owed)] bg-red-50"
        }`}
      >
        <p className="text-sm font-medium text-[var(--muted)]">
          {isRefund ? "Estimated refund" : "Estimated amount owed"}
        </p>
        <p
          className={`text-3xl font-bold ${
            isRefund ? "text-[var(--refund)]" : "text-[var(--owed)]"
          }`}
        >
          ${Math.abs(result.refundOrOwed).toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button type="button" className="btn-primary">
          Print return (simulated)
        </button>
        <button type="button" className="btn-secondary">
          Save PDF (simulated)
        </button>
      </div>

      <p className="mt-6 text-sm text-[var(--muted)]">
        OpenTurbo is for demonstration only. Always use approved software or a
        tax professional for real filings.
      </p>

      <div className="mt-8 flex justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          Start a new return
        </button>
        <Link
          href="/"
          className="text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
