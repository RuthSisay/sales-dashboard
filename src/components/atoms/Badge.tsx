import { clsx } from "clsx";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  tone?: "positive" | "negative" | "neutral";
}

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-xs",
        tone === "positive" &&
          "border-[var(--color-teal)]/40 bg-[var(--color-teal)]/10 text-[var(--color-teal)]",
        tone === "negative" &&
          "border-[var(--color-rust)]/40 bg-[var(--color-rust)]/10 text-[var(--color-rust)]",
        tone === "neutral" &&
          "border-[var(--color-ink)]/20 bg-transparent text-[var(--color-ink-soft)]"
      )}
    >
      {children}
    </span>
  );
}
