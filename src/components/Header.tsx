"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-[var(--primary)]">
            OpenTurbo
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/file"
            className="text-sm font-medium text-[var(--primary)] hover:underline"
          >
            File
          </Link>
          <button
            type="button"
            className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--primary-light)]"
          >
            Sign in
          </button>
        </nav>
      </div>
    </header>
  );
}
