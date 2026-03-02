import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[var(--primary-light)]/40">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
            We make it fast and easy to get your taxes done{" "}
            <span className="text-[var(--primary)]">100% right</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--muted)]">
            Just answer simple questions and we&apos;ll guide you through filing
            your taxes. Get your maximum refund, guaranteed.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/file" className="btn-primary">
              Get started
            </Link>
            <Link href="/file" className="btn-secondary">
              Start my taxes
            </Link>
          </div>
        </div>
      </section>

      {/* Options - TurboTax style */}
      <section className="border-t border-[var(--border)] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold text-[var(--foreground)]">
            Taxes done 100% right, however you choose
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--primary-light)]/30 p-6 text-center">
              <div className="text-3xl">📋</div>
              <h3 className="mt-4 font-semibold text-[var(--foreground)]">
                File your own taxes
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Answer simple questions and we&apos;ll guide you through filing.
              </p>
              <Link
                href="/file"
                className="mt-4 inline-block text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                Start for free →
              </Link>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-white p-6 text-center shadow-sm">
              <div className="text-3xl">✓</div>
              <h3 className="mt-4 font-semibold text-[var(--foreground)]">
                Simple returns 100% free
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Form 1040 only—no schedules. Many filers qualify.
              </p>
              <Link
                href="/file"
                className="mt-4 inline-block text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                Get started →
              </Link>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-white p-6 text-center shadow-sm">
              <div className="text-3xl">🔒</div>
              <h3 className="mt-4 font-semibold text-[var(--foreground)]">
                Your security, built in
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Bank-level encryption. Your data is protected.
              </p>
              <Link
                href="/file"
                className="mt-4 inline-block text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                Learn more →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="border-t border-[var(--border)] bg-[var(--primary-light)]/20 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-xl font-bold text-[var(--foreground)]">
            Get your taxes done right and your biggest tax refund—guaranteed
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3 text-center text-sm text-[var(--foreground)]">
            <li>
              <strong>100% accurate calculations</strong> — So your taxes are
              done right, guaranteed.
            </li>
            <li>
              <strong>Your best tax outcome</strong> — We&apos;ll find every
              deduction and credit you deserve.
            </li>
            <li>
              <strong>Taxes done right</strong> — Backed for the full life of
              your return.
            </li>
          </ul>
        </div>
      </section>

      <footer className="border-t border-[var(--border)] bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-[var(--muted)]">
          OpenTurbo — Free tax filing. Not affiliated with Intuit or TurboTax.
        </div>
      </footer>
    </div>
  );
}
