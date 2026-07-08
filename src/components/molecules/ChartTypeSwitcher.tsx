import { SegmentedOption } from "@/components/atoms/SegmentedOption";
import type { ChartKind } from "@/types/sales";

const OPTIONS: { kind: ChartKind; label: string }[] = [
  { kind: "bar", label: "Bar" },
  { kind: "line", label: "Line" },
  { kind: "pie", label: "Pie" },
];

interface ChartTypeSwitcherProps {
  active: ChartKind;
  onChange: (kind: ChartKind) => void;
}

export function ChartTypeSwitcher({ active, onChange }: ChartTypeSwitcherProps) {
  return (
    <div
      role="tablist"
      aria-label="Select chart type"
      className="flex items-center gap-1 rounded-sm border border-[var(--color-panel-line)] bg-[var(--color-panel)] p-1"
    >
      {OPTIONS.map((option) => (
        <SegmentedOption
          key={option.kind}
          role="tab"
          active={option.kind === active}
          onClick={() => onChange(option.kind)}
        >
          {option.label}
        </SegmentedOption>
      ))}
    </div>
  );
}
