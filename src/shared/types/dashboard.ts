// ─── DASHBOARD ───────────────────────────────────────────────────────────────

import type { PaymentMethod, Uom } from "./common";
export interface DashboardKPIs {
  omsetNetIdr: number;
  omsetGrossIdr: number;
  trxCount: number;
  cogsIdr: number;
  cogsRatioPct: number;
  nettProfitIdr: number;
  nettMarginPct: number;
  criticalSkuCount: number;
  wasteIdr: number;
  wastePct: number;
  trends: {
    omsetPct: number;
    cogsPct: number;
    profitPct: number;
  };
}

export interface DashboardMonthlyChartItem {
  month: string; // e.g. "2026-11"
  omsetIdr: number;
  cogsIdr: number;
  profitIdr: number;
}

export interface DashboardLowStockItem {
  id: string;
  name: string;
  currentQty: number;
  minStock: number;
  uom: Uom;
  supplierName?: string | null;
  status: 'critical' | 'low' | 'overstock';
  burnRatePerDay: number;
}

export interface DashboardMenuPerformanceItem {
  name: string;
  category?: string;
  soldCount: number;
  sellingPriceIdr: number;
  cogsIdr: number;
  grossProfitIdr: number;
  marginPct: number | null;
}

export interface DashboardRecentSale {
  id: string;
  noNota: string;
  totalIdr: number;
  paymentMethod: PaymentMethod;
  soldAt: string;
}

export interface DashboardData {
  kpis: DashboardKPIs;
  chart: DashboardMonthlyChartItem[];
  lowStock: DashboardLowStockItem[];
  menuPerformance: DashboardMenuPerformanceItem[];
  recentSales: DashboardRecentSale[];
}
