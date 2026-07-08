import { NumberField } from "@/components/atoms/NumberField";
import { Button } from "@/components/atoms/Button";

interface ThresholdFilterProps {
  value: number;
  onChange: (value: number) => void;
  onReset: () => void;
}

export function ThresholdFilter({ value, onChange, onReset }: ThresholdFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[var(--color-paper-dim)]">
      <label
        htmlFor="sales-threshold"
        className="font-mono text-xs uppercase tracking-widest"
      >
        Min. monthly sales
      </label>
      <span className="font-mono text-xs">$</span>
      <NumberField
        id="sales-threshold"
        min={0}
        step={500}
        value={value}
        onValueChange={onChange}
        aria-describedby="sales-threshold-help"
      />
      <Button
        type="button"
        variant="ghost"
        onClick={onReset}
        className="!text-[var(--color-paper-dim)] hover:!bg-white/10"
      >
        Reset
      </Button>
      <span id="sales-threshold-help" className="sr-only">
        Only months at or above this amount are shown on the chart.
      </span>
    </div>
  );
}
