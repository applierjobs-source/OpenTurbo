# OpenTurbo

A TurboTax-style tax preparation web app. File your taxes with a simple step-by-step interview, income entry, deductions, credits, and a full review with refund/owe calculation.

## Features

- **Landing page** — Hero, “Get started”, and product options (file yourself, free simple returns, security)
- **Multi-step filing flow** — Welcome → Personal info → Filing status → Income (W-2, 1099, other) → Deductions → Credits → Review → Complete
- **Federal tax calculation** — 2024 tax year: brackets, standard/itemized deduction, credits, withholding vs. refund/owe
- **UI** — TurboTax-inspired blues and layout, progress steps, clear CTAs

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- Client-side state via React Context for the interview flow

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Click **Get started** or **Start my taxes** to go through the flow.

## Disclaimer

OpenTurbo is for **demonstration only**. Tax calculations are simplified and may not match the IRS exactly. Do not use for actual tax filing. Use approved software or a tax professional for real returns.

## Not Affiliated With

OpenTurbo is not affiliated with Intuit, TurboTax, or the IRS.
