"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";
import type { ChartKind, MonthlySales, YearlySalesRecord } from "@/types/sales";

const CATEGORY_COLORS = {
  furniture: "#d79a3b", // gold
  officeSupplies: "#2f6f6b", // teal
  technology: "#bf5b3a", // rust
} as const;

const CATEGORY_LABELS: Record<keyof typeof CATEGORY_COLORS, string> = {
  furniture: "Furniture",
  officeSupplies: "Office Supplies",
  technology: "Technology",
};

interface SalesChartProps {
  record: YearlySalesRecord;
  months: MonthlySales[];
  chartKind: ChartKind;
  threshold: number;
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-sm border border-[var(--color-panel-line)] bg-[var(--color-panel)] px-3 py-2 font-mono text-xs text-[var(--color-paper)] shadow-lg">
      <p className="mb-1 uppercase tracking-widest opacity-70">{label}</p>
      {payload.map((item) => (
        <p key={item.name} className="flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          {item.name}: {formatCurrency(item.value)}
        </p>
      ))}
    </div>
  );
}

export function SalesChart({ record, months, chartKind, threshold }: SalesChartProps) {
  if (months.length === 0) {
    return (
      <div className="flex h-[360px] flex-col items-center justify-center gap-2 border border-dashed border-[var(--color-panel-line)] text-center text-[var(--color-paper-dim)]">
        <p className="font-display text-lg italic">No months clear the threshold.</p>
        <p className="font-mono text-xs uppercase tracking-widest">
          Lower the minimum monthly sales filter to see data for {record.year}.
        </p>
      </div>
    );
  }

  if (chartKind === "bar") {
    return (
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={months} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#263248" vertical={false} />
          <XAxis
            dataKey="label"
            stroke="#8b93a3"
            tick={{ fontFamily: "var(--font-mono)", fontSize: 11 }}
          />
          <YAxis
            stroke="#8b93a3"
            tick={{ fontFamily: "var(--font-mono)", fontSize: 11 }}
            tickFormatter={(value) => formatCompactCurrency(Number(value))}
            width={56}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
          <Legend
            wrapperStyle={{ fontFamily: "var(--font-mono)", fontSize: 12 }}
            formatter={(value) => CATEGORY_LABELS[value as keyof typeof CATEGORY_COLORS] ?? value}
          />
          <Bar dataKey="furniture" stackId="sales" fill={CATEGORY_COLORS.furniture} name="furniture" />
          <Bar
            dataKey="officeSupplies"
            stackId="sales"
            fill={CATEGORY_COLORS.officeSupplies}
            name="officeSupplies"
          />
          <Bar
            dataKey="technology"
            stackId="sales"
            fill={CATEGORY_COLORS.technology}
            name="technology"
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (chartKind === "line") {
    return (
      <ResponsiveContainer width="100%" height={360}>
        <LineChart data={months} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#263248" vertical={false} />
          <XAxis
            dataKey="label"
            stroke="#8b93a3"
            tick={{ fontFamily: "var(--font-mono)", fontSize: 11 }}
          />
          <YAxis
            stroke="#8b93a3"
            tick={{ fontFamily: "var(--font-mono)", fontSize: 11 }}
            tickFormatter={(value) => formatCompactCurrency(Number(value))}
            width={56}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#8b93a3", strokeWidth: 1 }} />
          <Legend wrapperStyle={{ fontFamily: "var(--font-mono)", fontSize: 12 }} />
          <Line
            type="monotone"
            dataKey="total"
            name="Total sales"
            stroke="#d79a3b"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "#d79a3b" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  const pieData = record.categories.filter((c) => c.total >= threshold);

  return (
    <ResponsiveContainer width="100%" height={360}>
      <PieChart>
        <Tooltip content={<ChartTooltip />} />
        <Legend wrapperStyle={{ fontFamily: "var(--font-mono)", fontSize: 12 }} />
        <Pie
          data={pieData}
          dataKey="total"
          nameKey="category"
          innerRadius={70}
          outerRadius={120}
          paddingAngle={2}
          label={(entry) => formatCompactCurrency(Number(entry.value))}
          labelLine={false}
        >
          {pieData.map((entry) => (
            <Cell
              key={entry.category}
              fill={
                entry.category === "Furniture"
                  ? CATEGORY_COLORS.furniture
                  : entry.category === "Office Supplies"
                  ? CATEGORY_COLORS.officeSupplies
                  : CATEGORY_COLORS.technology
              }
            />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
