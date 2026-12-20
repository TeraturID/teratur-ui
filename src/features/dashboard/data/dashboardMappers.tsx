import {
  AlertTriangle,
  DollarSign,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import type {
  DashboardKPIs,
  DashboardLowStockItem,
  DashboardMenuPerformanceItem,
  DashboardMonthlyChartItem,
  DashboardRecentSale,
} from "@/shared/types/api";
import type {
  DashboardKpiStat,
  DashboardMenuFilter,
  FinancialChartItem,
  LowStockUiItem,
  RecentTransactionItem,
} from "../types";
import { formatRupiah, formatTrend } from "../utils/dashboardHelpers";

export const buildKpiStats = (
  kpi: DashboardKPIs | undefined,
): DashboardKpiStat[] => [
  {
    id: "revenue",
    title: "Total Omset Penjualan",
    value: kpi ? formatRupiah(kpi.omsetNetIdr) : "—",
    subtext: kpi
      ? `${kpi.trxCount.toLocaleString("id-ID")} Transaksi Selesai`
      : "Memuat...",
    icon: <DollarSign className="w-5 h-5 text-[#0066FF]" />,
    iconBg: "bg-[#0066FF]/10",
    trend: kpi ? formatTrend(kpi.trends.omsetPct) : "—",
    isPositive: (kpi?.trends.omsetPct ?? 0) >= 0,
    category: "Gross Revenue",
  },
  {
    id: "cogs",
    title: "Total COGS / HPP Bahan",
    value: kpi ? formatRupiah(kpi.cogsIdr) : "—",
    subtext: kpi
      ? `Rasio HPP ${kpi.cogsRatioPct}% (${kpi.cogsRatioPct <= 40 ? "Sangat Sehat" : kpi.cogsRatioPct <= 55 ? "Normal" : "Perlu Perhatian"})`
      : "Memuat...",
    icon: <ShoppingCart className="w-5 h-5 text-amber-500" />,
    iconBg: "bg-amber-50",
    trend: kpi ? formatTrend(kpi.trends.cogsPct, true) : "—",
    isPositive: (kpi?.trends.cogsPct ?? 0) <= 0,
    category: "Cost of Goods Sold",
  },
  {
    id: "net_profit",
    title: "Nett Profit (Laba Bersih)",
    value: kpi ? formatRupiah(kpi.nettProfitIdr) : "—",
    subtext: kpi
      ? `Margin Bersih ${kpi.nettMarginPct}% (Setelah Beban)`
      : "Memuat...",
    icon: <TrendingUp className="w-5 h-5 text-[#1D7F0E]" />,
    iconBg: "bg-[#48C92B]/10",
    trend: kpi ? formatTrend(kpi.trends.profitPct) : "—",
    isPositive: (kpi?.trends.profitPct ?? 0) >= 0,
    category: "Omset - COGS - Ops",
  },
  {
    id: "inventory_waste",
    title: "Stok Kritis & Waste",
    value: kpi ? `${kpi.criticalSkuCount} Item Kritis` : "—",
    subtext: kpi
      ? `Food Waste: ${formatRupiah(kpi.wasteIdr)} (${kpi.wastePct}%)`
      : "Memuat...",
    icon: <AlertTriangle className="w-5 h-5 text-rose-500" />,
    iconBg: "bg-rose-50",
    trend: "Just In Time Alert",
    isPositive: (kpi?.criticalSkuCount ?? 1) === 0,
    category: "Inventory & Waste",
  },
];

export const buildFinancialChart = (
  chartData: DashboardMonthlyChartItem[],
): FinancialChartItem[] => {
  const maxOmset = Math.max(...chartData.map((c) => c.omsetIdr), 1);
  return chartData.map((c) => {
    const revH = Math.max(4, Math.round((c.omsetIdr / maxOmset) * 90));
    const cogsH = Math.max(2, Math.round((c.cogsIdr / maxOmset) * 90));
    const profH = Math.max(
      2,
      Math.round((Math.max(c.profitIdr, 0) / maxOmset) * 90),
    );
    const monthShort = new Date(c.month + "-01").toLocaleDateString("id-ID", {
      month: "short",
    });
    return {
      label: monthShort,
      revenue: `${(c.omsetIdr / 1_000_000).toFixed(1)}M`,
      cogs: `${(c.cogsIdr / 1_000_000).toFixed(1)}M`,
      profit: `${(c.profitIdr / 1_000_000).toFixed(1)}M`,
      heightRev: revH,
      heightCogs: cogsH,
      heightProfit: profH,
    };
  });
};

export const buildLowStockItems = (
  lowStock: DashboardLowStockItem[],
): LowStockUiItem[] =>
  lowStock.map((item) => ({
    id: item.id,
    name: item.name,
    currentStock: `${item.currentQty} ${item.uom}`,
    minStock: `${item.minStock} ${item.uom}`,
    supplier: item.supplierName ?? "—",
    status:
      item.status === "critical"
        ? "Kritis"
        : item.status === "overstock"
          ? "Berlebih"
          : "Menipis",
    burnRate:
      item.burnRatePerDay != null
        ? `~${item.burnRatePerDay} ${item.uom} / hari`
        : "—",
    action: item.status === "overstock" ? "Cek Stok" : "Kelola Stok",
  }));

export const sortMenuPerformance = (
  rawMenuPerf: DashboardMenuPerformanceItem[],
  selectedMenuFilter: DashboardMenuFilter,
): DashboardMenuPerformanceItem[] =>
  selectedMenuFilter === "terlaris"
    ? [...rawMenuPerf].sort((a, b) => b.soldCount - a.soldCount)
    : [...rawMenuPerf].sort((a, b) => (b.marginPct ?? 0) - (a.marginPct ?? 0));

export const buildRecentTransactions = (
  recentSales: DashboardRecentSale[],
): RecentTransactionItem[] =>
  recentSales.map((s) => ({
    id: s.noNota,
    items: `Transaksi #${s.noNota}`,
    total: s.totalIdr,
    paymentMethod:
      s.paymentMethod === "cash" ? "Tunai" : s.paymentMethod.toUpperCase(),
    time: new Date(s.soldAt).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }));
