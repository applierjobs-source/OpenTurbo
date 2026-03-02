"use client";

import { useTax } from "@/context/TaxContext";

export default function StepPersonal() {
  const { data, updatePersonal, nextStep, prevStep } = useTax();
  const p = data.personalInfo;

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-[var(--foreground)]">
        Tell us about yourself
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        We need your legal name and address as they appear on your tax documents.
      </p>
      <form
        className="mt-8 space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          nextStep();
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              First name
            </label>
            <input
              type="text"
              className="input-field"
              value={p.firstName}
              onChange={(e) => updatePersonal({ firstName: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              Last name
            </label>
            <input
              type="text"
              className="input-field"
              value={p.lastName}
              onChange={(e) => updatePersonal({ lastName: e.target.value })}
              required
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Social Security Number
          </label>
          <input
            type="password"
            className="input-field font-mono"
            placeholder="XXX-XX-XXXX"
            value={p.ssn}
            onChange={(e) => updatePersonal({ ssn: e.target.value })}
            maxLength={11}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Date of birth
          </label>
          <input
            type="date"
            className="input-field"
            value={p.dateOfBirth}
            onChange={(e) => updatePersonal({ dateOfBirth: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
            Street address
          </label>
          <input
            type="text"
            className="input-field"
            value={p.address}
            onChange={(e) => updatePersonal({ address: e.target.value })}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              City
            </label>
            <input
              type="text"
              className="input-field"
              value={p.city}
              onChange={(e) => updatePersonal({ city: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              State
            </label>
            <input
              type="text"
              className="input-field"
              value={p.state}
              onChange={(e) => updatePersonal({ state: e.target.value })}
              maxLength={2}
              placeholder="CA"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              ZIP code
            </label>
            <input
              type="text"
              className="input-field"
              value={p.zip}
              onChange={(e) => updatePersonal({ zip: e.target.value })}
              maxLength={10}
            />
          </div>
        </div>
        <div className="flex gap-4 pt-4">
          <button type="button" onClick={prevStep} className="btn-secondary">
            Back
          </button>
          <button type="submit" className="btn-primary">
            Continue
          </button>
        </div>
      </form>
    </div>
  );
}
