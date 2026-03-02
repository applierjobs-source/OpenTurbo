"use client";

import { useTax } from "@/context/TaxContext";
import Link from "next/link";

export default function StepWelcome() {
  const { nextStep } = useTax();

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-[var(--foreground)]">
        Let&apos;s get your taxes done
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        We&apos;ll ask you simple questions and fill in the right forms. You can
        save and come back anytime.
      </p>
      <div className="mt-8 space-y-4">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Tax year: 2024 (filing in 2025)
        </p>
        <div className="flex gap-4">
          <button type="button" onClick={nextStep} className="btn-primary">
            Start my return
          </button>
          <Link href="/" className="btn-secondary">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}
