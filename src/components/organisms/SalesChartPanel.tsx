import { ChartTypeSwitcher } from "@/components/molecules/ChartTypeSwitcher";
import { ThresholdFilter } from "@/components/molecules/ThresholdFilter";
import { YearTabs } from "@/components/molecules/YearTabs";
import { SalesChart } from "@/components/organisms/SalesChart";
import type {
  ChartKind,
  MonthlySales,
  SalesYear,
  YearlySalesRecord,
} from "@/types/sales";

interface SalesChartPanelProps {
  years: SalesYear[];
  activeYear: SalesYear;
  onYearChange: (year: SalesYear) => void;
  chartKind: ChartKind;
  onChartKindChange: (kind: ChartKind) => void;
  threshold: number;
  onThresholdChange: (value: number) => void;
  onThresholdReset: () => void;
  record: YearlySalesRecord;
  months: MonthlySales[];
}

export function SalesChartPanel({
  years,
  activeYear,
  onYearChange,
  chartKind,
  onChartKindChange,
  threshold,
  onThresholdChange,
  onThresholdReset,
  record,
  months,
}: SalesChartPanelProps) {
  return (
    <section className="bg-[var(--color-panel)] text-[var(--color-paper)]">
      <div className="tear-divider tear-divider--dark" aria-hidden />
      <div className="flex flex-col gap-5 px-5 pb-6 pt-2 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-[var(--color-panel-line)] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl italic">
              Monthly performance &mdash; {record.year}
            </h2>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-paper-dim)]">
              {months.length} of 12 months shown
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <YearTabs years={years} activeYear={activeYear} onChange={onYearChange} />
            <ChartTypeSwitcher active={chartKind} onChange={onChartKindChange} />
          </div>
        </div>

        <ThresholdFilter
          value={threshold}
          onChange={onThresholdChange}
          onReset={onThresholdReset}
        />

        <SalesChart record={record} months={months} chartKind={chartKind} threshold={threshold} />
      </div>
    </section>
  );
}
