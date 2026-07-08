import { KpiCard } from "@/components/molecules/KpiCard";
import type { SalesYear, YearlySalesRecord } from "@/types/sales";

interface SalesSummaryStripProps {
  records: YearlySalesRecord[];
  activeYear: SalesYear;
  onSelectYear: (year: SalesYear) => void;
}

export function SalesSummaryStrip({
  records,
  activeYear,
  onSelectYear,
}: SalesSummaryStripProps) {
  return (
    <section aria-label="Yearly totals" className="flex flex-col gap-3 sm:flex-row">
      {records.map((record) => (
        <KpiCard
          key={record.year}
          record={record}
          active={record.year === activeYear}
          onSelect={() => onSelectYear(record.year)}
        />
      ))}
    </section>
  );
}
