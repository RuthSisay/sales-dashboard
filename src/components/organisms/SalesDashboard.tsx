"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardHeader } from "@/components/organisms/DashboardHeader";
import { SalesChartPanel } from "@/components/organisms/SalesChartPanel";
import { SalesSummaryStrip } from "@/components/organisms/SalesSummaryStrip";
import { DashboardTemplate } from "@/components/templates/DashboardTemplate";
import { fetchSalesData } from "@/lib/fetch-sales";
import type { ChartKind, SalesApiResponse, SalesYear } from "@/types/sales";

const DEFAULT_THRESHOLD = 0;

export function SalesDashboard() {
  const [data, setData] = useState<SalesApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeYear, setActiveYear] = useState<SalesYear>(2024);
  const [chartKind, setChartKind] = useState<ChartKind>("bar");
  const [threshold, setThreshold] = useState(DEFAULT_THRESHOLD);

  useEffect(() => {
    const controller = new AbortController();

    fetchSalesData(controller.signal)
      .then((response) => {
        setData(response);
        setError(null);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Something went wrong.");
      });

    return () => controller.abort();
  }, []);

  const activeRecord = useMemo(
    () => data?.years.find((record) => record.year === activeYear) ?? null,
    [data, activeYear]
  );

  const filteredMonths = useMemo(
    () => activeRecord?.months.filter((month) => month.total >= threshold) ?? [],
    [activeRecord, threshold]
  );

  if (error) {
    return (
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="font-display text-2xl italic">The ledger could not be opened.</p>
        <p className="font-mono text-sm text-[var(--color-ink-soft)]">{error}</p>
      </div>
    );
  }

  if (!data || !activeRecord) {
    return (
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="font-display text-2xl italic animate-pulse">Opening the ledger…</p>
      </div>
    );
  }

  const years = data.years.map((record) => record.year);

  return (
    <DashboardTemplate
      header={<DashboardHeader generatedAt={data.generatedAt} source={data.source} />}
      summary={
        <SalesSummaryStrip
          records={data.years}
          activeYear={activeYear}
          onSelectYear={setActiveYear}
        />
      }
      chart={
        <SalesChartPanel
          years={years}
          activeYear={activeYear}
          onYearChange={setActiveYear}
          chartKind={chartKind}
          onChartKindChange={setChartKind}
          threshold={threshold}
          onThresholdChange={setThreshold}
          onThresholdReset={() => setThreshold(DEFAULT_THRESHOLD)}
          record={activeRecord}
          months={filteredMonths}
        />
      }
    />
  );
}
