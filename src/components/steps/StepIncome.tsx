"use client";

import { useState } from "react";
import { useTax } from "@/context/TaxContext";
import type { Income1099 } from "@/lib/types";

export default function StepIncome() {
  const {
    data,
    addW2,
    updateW2,
    removeW2,
    add1099,
    update1099,
    remove1099,
    addOtherIncome,
    removeOtherIncome,
    nextStep,
    prevStep,
  } = useTax();
  const [showW2, setShowW2] = useState(false);
  const [show1099, setShow1099] = useState(false);
  const [showOther, setShowOther] = useState(false);

  const totalW2 =
    data.w2s.reduce((s, w) => s + w.wages, 0) +
    data.income1099.reduce((s, i) => s + i.amount, 0) +
    data.otherIncome.reduce((s, i) => s + i.amount, 0);

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-[var(--foreground)]">
        Enter your income
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        Add W-2s, 1099s, and any other income. We&apos;ll use this to calculate
        your return.
      </p>

      {/* W-2s */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            W-2 wage income
          </h2>
          {!showW2 && (
            <button
              type="button"
              onClick={() => setShowW2(true)}
              className="text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              + Add W-2
            </button>
          )}
        </div>
        {data.w2s.map((w) => (
          <div
            key={w.id}
            className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--primary-light)]/20 p-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Employer name"
                className="input-field"
                value={w.employer}
                onChange={(e) => updateW2(w.id, { employer: e.target.value })}
              />
              <input
                type="text"
                placeholder="Wages (Box 1)"
                className="input-field"
                value={w.wages || ""}
                onChange={(e) =>
                  updateW2(w.id, { wages: Number(e.target.value) || 0 })
                }
              />
              <input
                type="text"
                placeholder="Federal withholding (Box 2)"
                className="input-field"
                value={w.federalWithholding || ""}
                onChange={(e) =>
                  updateW2(w.id, {
                    federalWithholding: Number(e.target.value) || 0,
                  })
                }
              />
            </div>
            <button
              type="button"
              onClick={() => removeW2(w.id)}
              className="mt-2 text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
        {showW2 && (
          <div className="mt-4 rounded-lg border-2 border-dashed border-[var(--primary)] bg-[var(--primary-light)]/30 p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Employer name"
                className="input-field"
                id="new-employer"
              />
              <input
                type="number"
                placeholder="Wages (Box 1)"
                className="input-field"
                id="new-wages"
              />
              <input
                type="number"
                placeholder="Federal withholding (Box 2)"
                className="input-field"
                id="new-withholding"
              />
            </div>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const emp = (
                    document.getElementById("new-employer") as HTMLInputElement
                  )?.value;
                  const wages = Number(
                    (document.getElementById("new-wages") as HTMLInputElement)
                      ?.value || 0
                  );
                  const fed = Number(
                    (
                      document.getElementById(
                        "new-withholding"
                      ) as HTMLInputElement
                    )?.value || 0
                  );
                  addW2({
                    employer: emp || "Employer",
                    ein: "",
                    wages,
                    federalWithholding: fed,
                    socialSecurityWages: wages,
                    socialSecurityWithholding: 0,
                    medicareWages: wages,
                    medicareWithholding: 0,
                  });
                  setShowW2(false);
                }}
                className="btn-primary"
              >
                Save W-2
              </button>
              <button
                type="button"
                onClick={() => setShowW2(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 1099 */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            ​1099 income
          </h2>
          {!show1099 && (
            <button
              type="button"
              onClick={() => setShow1099(true)}
              className="text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              + Add 1099
            </button>
          )}
        </div>
        {data.income1099.map((i) => (
          <div
            key={i.id}
            className="mt-4 flex items-center justify-between rounded-lg border border-[var(--border)] bg-white p-4"
          >
            <span className="font-medium">{i.type}: {i.payer} — ${i.amount.toLocaleString()}</span>
            <button
              type="button"
              onClick={() => remove1099(i.id)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
        {show1099 && (
          <Add1099Form
            onAdd={(type, payer, amount) => {
              add1099({ type, payer, amount });
              setShow1099(false);
            }}
            onCancel={() => setShow1099(false)}
          />
        )}
      </section>

      {/* Other income */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Other income
          </h2>
          {!showOther && (
            <button
              type="button"
              onClick={() => setShowOther(true)}
              className="text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              + Add other
            </button>
          )}
        </div>
        {data.otherIncome.map((i) => (
          <div
            key={i.id}
            className="mt-4 flex items-center justify-between rounded-lg border border-[var(--border)] bg-white p-4"
          >
            <span>{i.description} — ${i.amount.toLocaleString()}</span>
            <button
              type="button"
              onClick={() => removeOtherIncome(i.id)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
        {showOther && (
          <AddOtherForm
            onAdd={(desc, amount) => {
              addOtherIncome({ description: desc, amount });
              setShowOther(false);
            }}
            onCancel={() => setShowOther(false)}
          />
        )}
      </section>

      <p className="mt-6 font-medium text-[var(--foreground)]">
        Total income so far: ${totalW2.toLocaleString()}
      </p>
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

function Add1099Form({
  onAdd,
  onCancel,
}: {
  onAdd: (type: Income1099["type"], payer: string, amount: number) => void;
  onCancel: () => void;
}) {
  const [type, setType] = useState<Income1099["type"]>("1099-NEC");
  const [payer, setPayer] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div className="mt-4 rounded-lg border-2 border-dashed border-[var(--primary)] bg-[var(--primary-light)]/30 p-4">
      <select
        className="input-field mb-3"
        value={type}
        onChange={(e) => setType(e.target.value as Income1099["type"])}
      >
        <option value="1099-NEC">1099-NEC</option>
        <option value="1099-INT">1099-INT</option>
        <option value="1099-DIV">1099-DIV</option>
        <option value="1099-MISC">1099-MISC</option>
        <option value="1099-G">1099-G</option>
      </select>
      <input
        type="text"
        placeholder="Payer name"
        className="input-field mb-3"
        value={payer}
        onChange={(e) => setPayer(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        className="input-field mb-3"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() =>
            onAdd(type, payer, Number(amount) || 0)
          }
          className="btn-primary"
        >
          Save
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </div>
  );
}

function AddOtherForm({
  onAdd,
  onCancel,
}: {
  onAdd: (description: string, amount: number) => void;
  onCancel: () => void;
}) {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div className="mt-4 rounded-lg border-2 border-dashed border-[var(--primary)] bg-[var(--primary-light)]/30 p-4">
      <input
        type="text"
        placeholder="Description (e.g. Unemployment)"
        className="input-field mb-3"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        className="input-field mb-3"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onAdd(desc, Number(amount) || 0)}
          className="btn-primary"
        >
          Save
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </div>
  );
}
