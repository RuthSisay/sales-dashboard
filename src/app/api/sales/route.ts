import { NextResponse } from "next/server";
import { getMockSalesData } from "@/lib/mock-sales-data";
import type { SalesApiResponse } from "@/types/sales";

// This route stands in for a real backend / third-party API.
// The dashboard fetches from this endpoint over HTTP (see src/lib/fetch-sales.ts),
// so swapping the body of this handler for a real database call or an
// upstream API call (e.g. a Kaggle-sourced dataset loaded into a DB) is all
// that's needed to move from mock data to a live integration.
export async function GET() {
  const years = getMockSalesData();

  const payload: SalesApiResponse = {
    source: "mock",
    generatedAt: new Date().toISOString(),
    years,
  };

  return NextResponse.json(payload);
}
