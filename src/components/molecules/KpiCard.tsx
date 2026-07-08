import { Badge } from "@/components/atoms/Badge";
import { formatCompactCurrency, formatPercent } from "@/lib/format";
import type { YearlySalesRecord } from "@/types/sales";
import { clsx } from "clsx";

interface KpiCardProps {
  record: YearlySalesRecord;
  active: boolean;
  onSelect: () => void;
}

export function KpiCard({ record, active, onSelect }: KpiCardProps) {
  const growth = record.yearOverYearGrowth;
  const tone = growth == null ? "neutral" : growth >= 0 ? "positive" : "negative";

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={clsx(
        "flex min-w-[10rem] flex-1 flex-col items-start gap-2 rounded-sm border px-4 py-3 text-left transition-colors duration-150",
        active
          ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
          : "border-[var(--color-ink)]/15 bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-ink)]/40"
      )}
    >
      <span className="font-mono text-xs uppercase tracking-widest opacity-60">
        FY {record.year}
      </span>
      <span className="font-display text-2xl font-semibold">
        {formatCompactCurrency(record.yearTotal)}
      </span>
      {growth != null ? (
        <Badge tone={tone}>{formatPercent(growth)} vs prior year</Badge>
      ) : (
        <Badge tone="neutral">baseline year</Badge>
      )}
    </button>
  );
}
