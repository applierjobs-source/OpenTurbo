"use client";

import { useTax } from "@/context/TaxContext";
import ProgressSteps from "./ProgressSteps";
import StepWelcome from "./steps/StepWelcome";
import StepPersonal from "./steps/StepPersonal";
import StepFilingStatus from "./steps/StepFilingStatus";
import StepIncome from "./steps/StepIncome";
import StepDeductions from "./steps/StepDeductions";
import StepCredits from "./steps/StepCredits";
import StepReview from "./steps/StepReview";
import StepComplete from "./steps/StepComplete";

export default function FileWizard() {
  const { step } = useTax();

  const showProgress = step !== "welcome" && step !== "complete";

  return (
    <div className="rounded-xl bg-white p-6 shadow-lg sm:p-8">
      {showProgress && <ProgressSteps />}
      {step === "welcome" && <StepWelcome />}
      {step === "personal" && <StepPersonal />}
      {step === "filing-status" && <StepFilingStatus />}
      {step === "income" && <StepIncome />}
      {step === "deductions" && <StepDeductions />}
      {step === "credits" && <StepCredits />}
      {step === "review" && <StepReview />}
      {step === "complete" && <StepComplete />}
    </div>
  );
}
