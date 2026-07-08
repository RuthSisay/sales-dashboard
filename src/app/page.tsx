import Link from "next/link";
import { Button } from "@/components/atoms/Button";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 px-6">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-ink-soft)]">
        Est. 2026 &middot; Atomic Design Edition
      </p>
      <h1 className="font-display text-5xl font-semibold italic leading-tight sm:text-6xl">
        The Sales Ledger
      </h1>
      <p className="max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)]">
        A compact sales dashboard built with Next.js 15, TypeScript, Tailwind
        CSS and Recharts, following atomic design. Three fiscal years —
        2022, 2023, 2024 — broken down by month and product category, with a
        threshold filter and switchable chart types.
      </p>
      <Link href="/dashboard">
        <Button>Open the dashboard →</Button>
      </Link>
    </main>
  );
}
