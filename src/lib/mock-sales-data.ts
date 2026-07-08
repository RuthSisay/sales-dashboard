import type {
  CategoryBreakdown,
  MonthlySales,
  ProductCategory,
  SalesYear,
  YearlySalesRecord,
} from "@/types/sales";

/**
 * Mock data generator.
 *
 * The shape of this dataset (Order Date -> Sales, split across the
 * "Furniture", "Office Supplies" and "Technology" categories) mirrors the
 * well-known "Sample Superstore" dataset published on Kaggle
 * (https://www.kaggle.com/datasets/vivek468/superstore-dataset-final).
 *
 * Kaggle requires an authenticated account + API token to download files,
 * which isn't available in this environment, so real category names and a
 * realistic order of magnitude are reused here and the individual order
 * rows are synthesized with a seeded pseudo-random generator. Swap
 * `getMockSalesData` for a real fetch (see src/app/api/sales/route.ts and
 * src/lib/fetch-sales.ts) once you have downloaded the real CSV or wired
 * up another live API.
 */

const MONTHS: { month: string; label: string }[] = [
  { month: "January", label: "Jan" },
  { month: "February", label: "Feb" },
  { month: "March", label: "Mar" },
  { month: "April", label: "Apr" },
  { month: "May", label: "May" },
  { month: "June", label: "Jun" },
  { month: "July", label: "Jul" },
  { month: "August", label: "Aug" },
  { month: "September", label: "Sep" },
  { month: "October", label: "Oct" },
  { month: "November", label: "Nov" },
  { month: "December", label: "Dec" },
];

const CATEGORY_WEIGHT: Record<ProductCategory, number> = {
  Furniture: 0.33,
  "Office Supplies": 0.28,
  Technology: 0.39,
};

const YEAR_BASE: Record<SalesYear, number> = {
  2022: 42000,
  2023: 51000,
  2024: 61500,
};

// Small deterministic seasonal curve (retail-like: slow Q1, back-to-school
// bump in Aug/Sep, holiday peak in Nov/Dec).
const SEASONALITY = [
  0.78, 0.74, 0.86, 0.9, 0.95, 0.98, 0.92, 1.08, 1.12, 1.05, 1.35, 1.55,
];

/** Mulberry32 seeded PRNG so numbers are stable between server & client renders. */
function mulberry32(seed: number) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildYear(year: SalesYear): YearlySalesRecord {
  const rand = mulberry32(year * 7919);
  const base = YEAR_BASE[year];

  const months: MonthlySales[] = MONTHS.map(({ month, label }, i) => {
    const noise = 0.9 + rand() * 0.2; // +/-10% month-to-month noise
    const total = Math.round(base * SEASONALITY[i] * noise);

    const furnitureNoise = 0.9 + rand() * 0.2;
    const officeNoise = 0.9 + rand() * 0.2;

    const furniture = Math.round(total * CATEGORY_WEIGHT.Furniture * furnitureNoise);
    const officeSupplies = Math.round(
      total * CATEGORY_WEIGHT["Office Supplies"] * officeNoise
    );
    const technology = Math.max(total - furniture - officeSupplies, 0);

    return {
      month,
      label,
      total: furniture + officeSupplies + technology,
      furniture,
      officeSupplies,
      technology,
    };
  });

  const yearTotal = months.reduce((sum, m) => sum + m.total, 0);

  const categories: CategoryBreakdown[] = [
    {
      category: "Furniture",
      total: months.reduce((sum, m) => sum + m.furniture, 0),
    },
    {
      category: "Office Supplies",
      total: months.reduce((sum, m) => sum + m.officeSupplies, 0),
    },
    {
      category: "Technology",
      total: months.reduce((sum, m) => sum + m.technology, 0),
    },
  ];

  return { year, months, categories, yearTotal, yearOverYearGrowth: null };
}

export function getMockSalesData(): YearlySalesRecord[] {
  const years = ([2022, 2023, 2024] as SalesYear[]).map(buildYear);

  return years.map((record, index) => {
    if (index === 0) return record;
    const previous = years[index - 1];
    const growth =
      previous.yearTotal === 0
        ? null
        : ((record.yearTotal - previous.yearTotal) / previous.yearTotal) * 100;
    return { ...record, yearOverYearGrowth: growth };
  });
}
