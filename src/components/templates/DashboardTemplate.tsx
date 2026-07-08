import type { ReactNode } from "react";

interface DashboardTemplateProps {
  header: ReactNode;
  summary: ReactNode;
  chart: ReactNode;
}

/**
 * Pure layout: this template knows nothing about sales data. It only
 * arranges the three regions of the page (masthead, KPI strip, chart
 * panel), so it can be reused for any dataset by passing different
 * organisms into its slots.
 */
export function DashboardTemplate({ header, summary, chart }: DashboardTemplateProps) {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-10 sm:px-8">
      {header}
      {summary}
      <div className="overflow-hidden rounded-sm shadow-[0_1px_0_0_rgba(16,21,28,0.1)]">
        {chart}
      </div>
    </div>
  );
}
