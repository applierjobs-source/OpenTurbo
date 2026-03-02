"use client";

import { useTax, STEPS, type StepId } from "@/context/TaxContext";

const STEP_LABELS: Record<StepId, string> = {
  welcome: "Start",
  personal: "Personal info",
  "filing-status": "Filing status",
  income: "Income",
  deductions: "Deductions",
  credits: "Credits",
  review: "Review",
  complete: "Complete",
};

export default function ProgressSteps() {
  const { step } = useTax();
  const currentIndex = STEPS.indexOf(step);

  return (
    <nav aria-label="Progress" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2">
        {STEPS.map((s, i) => {
          const isActive = s === step;
          const isPast = i < currentIndex;
          return (
            <li key={s} className="flex items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  isActive
                    ? "bg-[var(--primary)] text-white"
                    : isPast
                      ? "bg-[var(--primary-light)] text-[var(--primary)]"
                      : "bg-white text-[var(--muted)] border border-[var(--border)]"
                }`}
              >
                {STEP_LABELS[s]}
              </span>
              {i < STEPS.length - 1 && (
                <span
                  className="h-0.5 w-4 rounded bg-[var(--border)]"
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
