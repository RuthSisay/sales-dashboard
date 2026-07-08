import type { InputHTMLAttributes } from "react";
import { clsx } from "clsx";

interface NumberFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  onValueChange: (value: number) => void;
}

export function NumberField({
  onValueChange,
  className,
  ...props
}: NumberFieldProps) {
  return (
    <input
      type="number"
      inputMode="numeric"
      onChange={(event) => onValueChange(Number(event.target.value) || 0)}
      className={clsx(
        "w-28 rounded-sm border border-[var(--color-ink)]/25 bg-[var(--color-paper)] px-2.5 py-1.5 font-mono text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-gold)]",
        className
      )}
      {...props}
    />
  );
}
