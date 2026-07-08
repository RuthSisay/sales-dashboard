interface DashboardHeaderProps {
  generatedAt?: string;
  source: "mock" | "live" | "loading";
}

export function DashboardHeader({ generatedAt, source }: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-[var(--color-ink)]/15 pb-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-ink-soft)]">
            No. 001 &middot; Annual Review
          </p>
          <h1 className="font-display text-4xl font-semibold italic tracking-tight sm:text-5xl">
            The Sales Ledger
          </h1>
        </div>
        <div className="text-right font-mono text-xs uppercase tracking-widest text-[var(--color-ink-soft)]">
          <p>Source: {source === "loading" ? "loading…" : source}</p>
          {generatedAt && <p>As of {new Date(generatedAt).toLocaleString()}</p>}
        </div>
      </div>
      <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-ink-soft)]">
        A running account of store performance across Furniture, Office
        Supplies and Technology &mdash; compiled from three fiscal years of
        order records, in the tradition of the merchant&apos;s ledger.
      </p>
    </header>
  );
}
