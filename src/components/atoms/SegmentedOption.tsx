import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";

interface SegmentedOptionProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function SegmentedOption({
  active,
  className,
  ...props
}: SegmentedOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={clsx(
        "rounded-sm px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]",
        active
          ? "bg-[var(--color-gold)] text-[var(--color-panel)]"
          : "text-[var(--color-paper-dim)] hover:text-[var(--color-paper)]",
        className
      )}
      {...props}
    />
  );
}
