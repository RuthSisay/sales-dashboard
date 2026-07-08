import { SegmentedOption } from "@/components/atoms/SegmentedOption";
import type { SalesYear } from "@/types/sales";

interface YearTabsProps {
  years: SalesYear[];
  activeYear: SalesYear;
  onChange: (year: SalesYear) => void;
}

export function YearTabs({ years, activeYear, onChange }: YearTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Select sales year"
      className="flex items-center gap-1 rounded-sm border border-[var(--color-panel-line)] bg-[var(--color-panel)] p-1"
    >
      {years.map((year) => (
        <SegmentedOption
          key={year}
          role="tab"
          active={year === activeYear}
          onClick={() => onChange(year)}
        >
          {year}
        </SegmentedOption>
      ))}
    </div>
  );
}
