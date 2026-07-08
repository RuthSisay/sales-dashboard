export type SalesYear = 2022 | 2023 | 2024;

export type ProductCategory = "Furniture" | "Office Supplies" | "Technology";

export interface MonthlySales {
  month: string;
  /** Short month label used on chart axes, e.g. "Jan" */
  label: string;
  total: number;
  furniture: number;
  officeSupplies: number;
  technology: number;
}

export interface CategoryBreakdown {
  category: ProductCategory;
  total: number;
}

export interface YearlySalesRecord {
  year: SalesYear;
  months: MonthlySales[];
  categories: CategoryBreakdown[];
  yearTotal: number;
  yearOverYearGrowth: number | null;
}

export type ChartKind = "bar" | "line" | "pie";

export interface SalesApiResponse {
  source: "mock" | "live";
  generatedAt: string;
  years: YearlySalesRecord[];
}
