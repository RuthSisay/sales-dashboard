import type { SalesApiResponse } from "@/types/sales";

/**
 * Fetches sales data from our internal API route (src/app/api/sales/route.ts).
 * The route currently returns synthesized mock data, but because the
 * dashboard talks to it over `fetch`, pointing this at any external API
 * (Kaggle-exported CSV re-hosted behind an endpoint, a real sales backend,
 * etc.) requires no changes on the component side.
 */
export async function fetchSalesData(signal?: AbortSignal): Promise<SalesApiResponse> {
  const res = await fetch("/api/sales", { signal, cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Failed to load sales data (status ${res.status})`);
  }

  return res.json() as Promise<SalesApiResponse>;
}
