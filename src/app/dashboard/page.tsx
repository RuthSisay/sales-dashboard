import { SalesDashboard } from "@/components/organisms/SalesDashboard";

// This page intentionally stays a thin shell: it owns no state and no
// markup of its own. The dashboard started here as an empty page and the
// <SalesDashboard /> organism (fetching + KPIs + chart panel) was slotted
// in afterwards, so this file is the seam between routing and UI.
export default function DashboardPage() {
  return <SalesDashboard />;
}
