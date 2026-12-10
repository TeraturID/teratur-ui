import React, { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  AlertTriangle,
  ArrowUpRight,
  ChevronRight,
  CreditCard,
  Banknote,
  Flame,
  Clock,
  Sparkles,
  CheckCircle2,
  X,
  RefreshCw,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import { IloveTeraturLogo } from "../../../../assets";
import { useDashboard } from "../../../../hooks/useDashboard";
import { useOutlets } from "../../../../hooks/useOutlets";
import { useIngredients } from "../../../../hooks/useIngredients";
import { useActiveShift } from "../../../../hooks/useShifts";

// ─── Helper: map timeRange UI value → BE range param ──────────────────────
const timeRangeToApiRange = (tr: string): "today" | "yesterday" | "week" | "month" => {
  const map: Record<string, "today" | "yesterday" | "week" | "month"> = {
    hari: "today",
    kemarin: "yesterday",
    minggu: "week",
    bulan: "month",
  };
  return map[tr] || "month";
};

const formatRupiah = (val: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(val || 0);

const formatTrend = (pct: number, invert = false) => {
  if (pct === 0) return "Tidak ada perubahan";
  const isPositive = invert ? pct < 0 : pct > 0;
  return `${isPositive ? "+" : "-"}${Math.abs(pct)}%`;
};

const DashboardStatistik: React.FC = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState<string>("bulan");
  const [selectedStockModal, setSelectedStockModal] = useState<boolean>(false);
  const [selectedMenuFilter, setSelectedMenuFilter] = useState<
    "terlaris" | "margin_tinggi"
  >("terlaris");

  // ── State form waste modal ──────────────────────────────────────────────
  const [wasteItemId, setWasteItemId] = useState<string>("");
  const [wasteQty, setWasteQty] = useState<string>("");
  const [wasteReason, setWasteReason] = useState<"expired" | "damaged" | "trial_fail" | "lost">("expired");
  const [wasteNotes, setWasteNotes] = useState<string>("");

  // ── Hooks ───────────────────────────────────────────────────────────────
  const apiRange = timeRangeToApiRange(timeRange);
  const { dashboardData, isLoading, isError, refetch, recordWaste, isRecordingWaste } =
    useDashboard({ range: apiRange });

  const { ingredients } = useIngredients();
  const { outlets, activeOutletId } = useOutlets();
  const activeOutlet = outlets.find((o) => o.id === activeOutletId);
  const { data: activeShift, isLoading: isLoadingShift } = useActiveShift();

  // ── Derived KPI Stats from API ──────────────────────────────────────────
  const kpi = dashboardData?.kpis;
  const kpiStats = [
    {
      id: "revenue",
      title: "Total Omset Penjualan",
      value: kpi ? formatRupiah(kpi.omsetNetIdr) : "—",
      subtext: kpi ? `${kpi.trxCount.toLocaleString("id-ID")} Transaksi Selesai` : "Memuat...",
      icon: <DollarSign className="w-5 h-5 text-[#337DBC]" />,
      iconBg: "bg-[#337DBC]/10",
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
      subtext: kpi ? `Margin Bersih ${kpi.nettMarginPct}% (Setelah Beban)` : "Memuat...",
      icon: <TrendingUp className="w-5 h-5 text-[#84C163]" />,
      iconBg: "bg-[#84C163]/10",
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

  // ── Derived chart from API (map to bar heights) ─────────────────────────
  const chartData = dashboardData?.chart ?? [];
  const maxOmset = Math.max(...chartData.map((c) => c.omsetIdr), 1);
  const financialChart = chartData.map((c) => {
    const revH = Math.max(4, Math.round((c.omsetIdr / maxOmset) * 90));
    const cogsH = Math.max(2, Math.round((c.cogsIdr / maxOmset) * 90));
    const profH = Math.max(2, Math.round((Math.max(c.profitIdr, 0) / maxOmset) * 90));
    const monthShort = new Date(c.month + "-01").toLocaleDateString("id-ID", { month: "short" });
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

  // ── Derived low stock from API ──────────────────────────────────────────
  const lowStockItems = (dashboardData?.lowStock ?? []).map((item) => ({
    id: item.id,
    name: item.name,
    currentStock: `${item.currentQty} ${item.uom}`,
    minStock: `${item.minStock} ${item.uom}`,
    supplier: item.supplierName ?? "—",
    status: item.status === "critical" ? "Kritis" : "Menipis",
    burnRate: item.burnRatePerDay != null ? `~${item.burnRatePerDay} ${item.uom} / hari` : "—",
    action: item.status === "critical" ? "PO Urgent" : "Reorder",
  }));

  // ── Derived menu performance from API ──────────────────────────────────
  const rawMenuPerf = dashboardData?.menuPerformance ?? [];
  const menuPerformance =
    selectedMenuFilter === "terlaris"
      ? [...rawMenuPerf].sort((a, b) => b.soldCount - a.soldCount)
      : [...rawMenuPerf].sort((a, b) => (b.marginPct ?? 0) - (a.marginPct ?? 0));

  // ── Derived recent transactions from API ───────────────────────────────
  const recentTransactions = (dashboardData?.recentSales ?? []).map((s) => ({
    id: s.noNota,
    items: `Transaksi #${s.noNota}`,
    total: s.totalIdr,
    paymentMethod: s.paymentMethod === "cash" ? "Tunai" : s.paymentMethod.toUpperCase(),
    time: new Date(s.soldAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
  }));

  if (isLoading) {
    return (
      <div className="bg-[#F8FAFC] min-h-screen pb-28 flex items-center justify-center">
        <div className="text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-[#337DBC] animate-spin mx-auto" />
          <p className="text-slate-600 font-semibold">Memuat data dashboard...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-[#F8FAFC] min-h-screen pb-28 flex items-center justify-center">
        <div className="text-center space-y-3 max-w-sm">
          <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto" />
          <p className="text-slate-900 font-bold">Gagal memuat data dashboard</p>
          <p className="text-slate-500 text-sm">Pastikan server backend berjalan dan outlet aktif sudah dipilih.</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-[#337DBC] text-white text-sm font-bold rounded-xl flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen   pb-28 text-slate-800 selection:bg-[#337DBC]/10">
      <div className=" mx-auto space-y-5 sm:space-y-6">
        {/* ================= 1. EXECUTIVE HEADER ================= */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-2 text-[#337DBC] rounded-xl flex items-center justify-center">
                <img
                  src={IloveTeraturLogo}
                  alt="Logo TERATUR"
                  className="w-10 h-full object-contain"
                />{" "}
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Ringkasan Bisnis & Operasional TERATUR
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              {activeOutlet && (
                <>
                  <span className="flex items-center gap-1 font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                    <Store className="w-3.5 h-3.5 text-[#337DBC]" /> {activeOutlet.name}
                  </span>
                  <span>•</span>
                </>
              )}
              <span
                className={`flex items-center gap-1 font-semibold px-2 py-0.5 rounded-md ${
                  activeShift
                    ? "text-emerald-700 bg-emerald-50"
                    : "text-slate-600 bg-slate-100"
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {isLoadingShift
                  ? "Memuat shift..."
                  : activeShift
                    ? `Shift ${activeShift.shiftName === "morning" ? "Pagi" : "Sore"} Aktif`
                    : "Shift Belum Dibuka"}
              </span>
              <span>•</span>
              <button
                onClick={() => refetch()}
                className="flex items-center gap-1 text-[#337DBC] font-semibold hover:underline cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh
              </button>
            </div>
          </div>

          {/* Quick Filters & Shortcuts */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Filter Waktu */}
            <div className="inline-flex rounded-xl p-1 bg-slate-100 border border-slate-200/60 text-xs">
              {["hari", "kemarin", "minggu", "bulan"].map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setTimeRange(type);
                    toast.info(`Memuat data statistik periode: ${type}`);
                  }}
                  className={`px-3 py-1.5 rounded-lg capitalize transition-all font-semibold cursor-pointer ${
                    timeRange === type
                      ? "bg-white text-[#337DBC] shadow-sm font-bold"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Shortcut Input Opname / Waste */}
            <button
              onClick={() => navigate(ROUTES.DASHBOARD.PERSEDIAAN)}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Package className="w-3.5 h-3.5 text-slate-600" />
              Kelola Stok & Waste
            </button>

            {/* Shortcut Master Data Resep / HPP */}
            <button
              onClick={() => navigate(ROUTES.DASHBOARD.MASTER_DATA.INDEX)}
              className="px-4 py-2 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-[#337DBC]/30 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Master Produk & HPP
            </button>
          </div>
        </div>

        {/* ================= 2. CORE FINANCIAL & OPERATIONAL KPIS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {kpiStats.map((kpi) => (
            <div
              key={kpi.id}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/70 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  {kpi.title}
                </span>
                <div
                  className={`w-8 h-8 rounded-xl ${kpi.iconBg} flex items-center justify-center shrink-0`}
                >
                  {kpi.icon}
                </div>
              </div>

              <div className="mt-2.5">
                <h3 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight">
                  {kpi.value}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5 font-medium truncate">
                  {kpi.subtext}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-[11px]">
                <span
                  className={`inline-flex items-center gap-0.5 font-bold px-1.5 py-0.5 rounded-md ${
                    kpi.isPositive
                      ? "text-emerald-700 bg-emerald-50"
                      : "text-rose-700 bg-rose-50"
                  }`}
                >
                  {kpi.isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {kpi.trend}
                </span>
                <span className="text-slate-400 font-semibold truncate">
                  {kpi.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ================= 3. GRAFIK KEUANGAN & CASH SUMMARY ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Kolom 1 & 2: Tren Omset vs COGS vs Nett Profit */}
          <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
                  Laporan Performa Keuangan
                </h2>
                <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                  Tren Omset, COGS (HPP), dan Laba Bersih
                </p>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-3 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-[#337DBC]" />
                  <span className="text-slate-600">Omset</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-amber-400" />
                  <span className="text-slate-600">HPP</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-[#84C163]" />
                  <span className="text-slate-600">Nett Profit</span>
                </div>
              </div>
            </div>

            {/* Container Bar Chart */}
            <div className="w-full h-52 sm:h-64 flex items-end justify-between pt-6 px-3 sm:px-6 bg-slate-50/60 rounded-xl border border-slate-100 relative">
              {/* Grid Lines */}
              <div className="absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between pointer-events-none px-4 opacity-40">
                <div className="border-b border-slate-300 w-full" />
                <div className="border-b border-slate-300 w-full" />
                <div className="border-b border-slate-300 w-full" />
              </div>

              {/* Data Bars */}
              {financialChart.length === 0 ? (
                <p className="w-full my-auto text-center text-xs font-semibold text-slate-400">
                  Belum ada data transaksi pada periode ini.
                </p>
              ) : (
                financialChart.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center h-full justify-end w-[13%] group z-10"
                  >
                    <span className="text-[9px] sm:text-[10px] font-black text-slate-700 opacity-90 mb-1.5 group-hover:scale-105 transition-transform">
                      {item.revenue}
                    </span>

                    {/* Triple Bar Container */}
                    <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 h-full">
                      {/* Revenue Bar */}
                      <div
                        className="w-1/3 rounded-t-sm transition-all duration-300 bg-[#337DBC]"
                        style={{ height: `${item.heightRev}%` }}
                        title={`Omset: ${item.revenue}`}
                      />
                      {/* COGS Bar */}
                      <div
                        className="w-1/3 rounded-t-sm transition-all duration-300 bg-amber-400"
                        style={{ height: `${item.heightCogs}%` }}
                        title={`COGS: ${item.cogs}`}
                      />
                      {/* Profit Bar */}
                      <div
                        className="w-1/3 rounded-t-sm transition-all duration-300 bg-[#84C163]"
                        style={{ height: `${item.heightProfit}%` }}
                        title={`Nett Profit: ${item.profit}`}
                      />
                    </div>

                    <span className="text-[10px] sm:text-xs font-bold text-slate-500 mt-2">
                      {item.label}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Quick Insight */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 gap-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>
                  {kpi ? (
                    <>
                      Rasio HPP saat ini <strong>{kpi.cogsRatioPct}%</strong>{" "}
                      {kpi.cogsRatioPct <= 40
                        ? "(sehat, di bawah target 40%)"
                        : kpi.cogsRatioPct <= 55
                          ? "(normal, target ideal ≤40%)"
                          : "(perlu perhatian, target ideal ≤40%)"}
                      .
                    </>
                  ) : (
                    "Menghitung efisiensi HPP..."
                  )}
                </span>
              </span>
              <button
                onClick={() => navigate(ROUTES.DASHBOARD.LAPORAN_TRANSAKSI)}
                className="text-[#337DBC] font-bold hover:underline self-start sm:self-auto cursor-pointer"
              >
                Lihat Laporan Lengkap &rarr;
              </button>
            </div>
          </div>

          {/* Kolom 3: Ringkasan Finansial */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
                Ringkasan Finansial
              </h2>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                Omset, HPP & Laba Bersih
              </p>
            </div>

            <div className="space-y-3">
              {/* Omset Kotor */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-[#337DBC]/10 text-[#337DBC] rounded-lg">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      Omset Kotor
                    </span>
                  </div>
                  <span className="text-xs font-black text-[#337DBC]">
                    {kpi ? formatRupiah(kpi.omsetGrossIdr) : "—"}
                  </span>
                </div>
                <div className="flex justify-between text-xs pt-1">
                  <span className="text-slate-400">Diskon / Potongan:</span>
                  <span className="font-bold text-slate-900">
                    {kpi
                      ? formatRupiah(Math.max(kpi.omsetGrossIdr - kpi.omsetNetIdr, 0))
                      : "—"}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#337DBC] h-full"
                    style={{
                      width: `${
                        kpi && kpi.omsetGrossIdr > 0
                          ? Math.min((kpi.omsetNetIdr / kpi.omsetGrossIdr) * 100, 100)
                          : 100
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* Omset Net & HPP */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-[#84C163]/10 text-[#84C163] rounded-lg">
                      <Banknote className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      Omset Net
                    </span>
                  </div>
                  <span className="text-xs font-black text-[#84C163]">
                    {kpi ? formatRupiah(kpi.omsetNetIdr) : "—"}
                  </span>
                </div>
                <div className="flex justify-between text-xs pt-1">
                  <span className="text-slate-400">Rasio HPP:</span>
                  <span className="font-bold text-slate-900">
                    {kpi ? `${kpi.cogsRatioPct}%` : "—"}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#84C163] h-full"
                    style={{
                      width: `${kpi ? Math.min(Math.max(kpi.cogsRatioPct, 0), 100) : 0}%`,
                    }}
                  />
                </div>
              </div>

              {/* Laba Bersih & HPP */}
              <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 text-xs">
                <div className="flex justify-between font-bold text-amber-900 mb-1">
                  <span>Nett Profit:</span>
                  <span>{kpi ? formatRupiah(kpi.nettProfitIdr) : "—"}</span>
                </div>
                <p className="text-[11px] text-amber-700">
                  Margin bersih {kpi ? `${kpi.nettMarginPct}%` : "—"} • Total HPP{" "}
                  {kpi ? formatRupiah(kpi.cogsIdr) : "—"}.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate(ROUTES.DASHBOARD.PENGELUARAN)}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              Catat Pengeluaran Operasional &rarr;
            </button>
          </div>
        </div>

        {/* ================= 4. INVENTORY CONTROL & JUST-IN-TIME (LOW STOCK ALERT) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Box Low Stock & Just In Time Alert */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <h2 className="text-base font-bold text-slate-900">
                    Peringatan Bahan Baku Menipis (Just-In-Time)
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Stok berkurang otomatis dari transaksi kasir. Lakukan
                  pemesanan sebelum kehabisan.
                </p>
              </div>

              <button
                onClick={() => navigate(ROUTES.DASHBOARD.PERSEDIAAN)}
                className="text-xs font-bold text-[#337DBC] flex items-center gap-0.5 hover:underline cursor-pointer self-start sm:self-auto"
              >
                Buka Master Inventory <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {lowStockItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      <Package className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          {item.name}
                        </h4>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-rose-100 text-rose-700">
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Supplier:{" "}
                        <span className="font-medium text-slate-700">
                          {item.supplier}
                        </span>{" "}
                        • Laju Pakai: {item.burnRate}
                      </p>                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pl-11 sm:pl-0 shrink-0">
                    <div className="text-left sm:text-right">
                      <div className="text-xs font-black text-rose-600">
                        Sisa: {item.currentStock}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Min. Aman: {item.minStock}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        toast.success(
                          `Purchase Order untuk ${item.name} disiapkan ke ${item.supplier}`,
                        );
                      }}
                      className="px-3 py-1.5 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer"
                    >
                      {item.action}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Box Food Waste Management & Anti-Fraud Opname */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Food Waste Management
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    (kpi?.wastePct ?? 0) <= 1.5
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-rose-50 text-rose-700 border-rose-200"
                  }`}
                >
                  {(kpi?.wastePct ?? 0) <= 1.5 ? "Terkontrol Baik" : "Perlu Perhatian"}
                </span>
              </div>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                Monitoring Efisiensi Dapur
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Mencatat bahan expired, rusak, salah resep, dan selisih stok
                opname harian.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">
                  Waste Rusak / Tumpah
                </span>
                <span className="text-xs font-bold text-slate-900">
                  Rp 180.000
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">
                  Bahan Expired
                </span>
                <span className="text-xs font-bold text-slate-900">
                  Rp 140.000
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">
                  Selisih Opname / Selisih Kasir
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  Rp 0 (Akurat)
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#337DBC]/5 border border-[#337DBC]/20 text-xs text-[#337DBC]">
              <strong>Total Food Waste Rasio:</strong> 0.28% dari omset (Di
              bawah batas toleransi F&B nasional: 1.5%).
            </div>

            <button
              onClick={() => {
                setSelectedStockModal(true);
                toast.info("Membuka form pencatatan waste & selisih opname");
              }}
              className="w-full py-2 bg-[#84C163] hover:bg-[#72a953] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              + Catat Bahan Waste / Rusak
            </button>
          </div>
        </div>

        {/* ================= 5. PERFORMA PRODUK (MENU TERLARIS & ANALISIS MARGIN HPP) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Table Menu Terlaris & Margin */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Performa Menu & Analisis HPP
                </h2>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">
                  Daftar Menu Terlaris & Profitabilitas
                </p>
              </div>

              {/* Filter Switcher */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                <button
                  onClick={() => setSelectedMenuFilter("terlaris")}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    selectedMenuFilter === "terlaris"
                      ? "bg-white text-[#337DBC] shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Paling Laris
                </button>
                <button
                  onClick={() => setSelectedMenuFilter("margin_tinggi")}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    selectedMenuFilter === "margin_tinggi"
                      ? "bg-white text-[#337DBC] shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Margin Tertinggi (%)
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] sm:text-[11px] font-bold border-b border-slate-200/70 tracking-wider">
                  <tr>
                    <th className="p-4">Menu & Kategori</th>
                    <th className="p-4">Terjual</th>
                    <th className="p-4">Harga Jual</th>
                    <th className="p-4">HPP Bahan</th>
                    <th className="p-4">Gross Margin</th>
                    <th className="p-4 text-right">Laba Kotor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {menuPerformance.map((menu, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="p-4">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          {menu.soldCount >= 300 && (
                            <Flame className="w-3.5 h-3.5 text-amber-500" />
                          )}
                          {menu.name}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          Menu
                        </div>
                      </td>
                      <td className="p-4 font-black text-slate-800">
                        {menu.soldCount}{" "}
                        <span className="text-[10px] font-normal text-slate-400">
                          Porsi
                        </span>
                      </td>
                      <td className="p-4 text-slate-700 font-medium">
                        {formatRupiah(menu.sellingPriceIdr)}
                      </td>
                      <td className="p-4 text-amber-600 font-semibold">
                        {formatRupiah(menu.cogsIdr)}
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-xs">
                          {menu.marginPct}%
                        </span>
                      </td>
                      <td className="p-4 text-right font-black text-[#337DBC]">
                        {formatRupiah(menu.grossProfitIdr)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Arus Transaksi Kasir Terkini */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
                  Live Stream Kasir
                </h2>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">
                  Aktivitas Penjualan Real-Time
                </p>
              </div>
              <button
                onClick={() => navigate(ROUTES.DASHBOARD.LAPORAN_TRANSAKSI)}
                className="text-xs font-bold text-[#337DBC] flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                Semua <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 flex-1">
              {recentTransactions.map((trx) => (
                <div
                  key={trx.id}
                  className="p-3.5 hover:bg-slate-50/70 transition-colors space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400">
                      {trx.id}
                    </span>
                    <span className="text-xs font-black text-slate-900">
                      {formatRupiah(trx.total)}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-800 line-clamp-1">
                    {trx.items}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
                    <span className="flex items-center gap-1">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${trx.paymentMethod === "QRIS" || trx.paymentMethod === "TRANSFER" ? "bg-[#337DBC]" : "bg-[#84C163]"}`}
                      />
                      {trx.paymentMethod}
                    </span>
                    <span>{trx.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
              <button
                onClick={() =>
                  toast.success(
                    "Sistem kasir tersinkronisasi otomatis dengan cloud database",
                  )
                }
                className="text-xs font-bold text-[#337DBC] hover:underline cursor-pointer"
              >
                + Refresh Antrian Kasir
              </button>
            </div>
          </div>
        </div>

        {/* ================= MODAL: INPUT FOOD WASTE / SELISIH OPNAME ================= */}
        {selectedStockModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#337DBC]" />
                  <h3 className="font-bold text-slate-900 text-base">
                    Pencatatan Food Waste & Kerusakan
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedStockModal(false)}
                  className="p-1 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                }}
                className="p-5 space-y-4 text-xs sm:text-sm"
              >
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Pilih Bahan Baku *
                  </label>
                  <select
                    required
                    value={wasteItemId}
                    onChange={(e) => setWasteItemId(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                  >
                    <option value="">-- Pilih Bahan Baku --</option>
                    {ingredients.map((ing) => (
                      <option key={ing.id} value={ing.id}>
                        {ing.name} ({ing.uom})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Jumlah Terbuang *
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={wasteQty}
                      onChange={(e) => setWasteQty(e.target.value)}
                      placeholder="e.g. 0.5"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Alasan Waste
                    </label>
                    <select
                      value={wasteReason}
                      onChange={(e) => setWasteReason(e.target.value as typeof wasteReason)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    >
                      <option value="expired">Kedaluwarsa (Expired)</option>
                      <option value="damaged">Tumpah / Rusak</option>
                      <option value="trial_fail">Salah Produksi / Recipe Fail</option>
                      <option value="lost">Selisih Stock Opname</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Catatan Penanggung Jawab Kasir/Barista
                  </label>
                  <textarea
                    rows={2}
                    value={wasteNotes}
                    onChange={(e) => setWasteNotes(e.target.value)}
                    placeholder="e.g. Kemasan susu bocor saat pengiriman pagi..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedStockModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 cursor-pointer"
                  >
                    Batal
                  </button>
                <button
                  onClick={() => {
                    if (!wasteItemId || !wasteQty) {
                      toast.error("Pilih bahan baku dan masukkan jumlah waste");
                      return;
                    }
                    recordWaste({
                      itemType: "ingredient",
                      itemId: wasteItemId,
                      qty: parseFloat(wasteQty),
                      uom: ingredients.find((i) => i.id === wasteItemId)?.uom ?? "kg",
                      reason: wasteReason,
                    })
                      .then(() => {
                        toast.success("Data waste berhasil dicatat!");
                        setSelectedStockModal(false);
                        setWasteItemId("");
                        setWasteQty("");
                        setWasteNotes("");
                      })
                      .catch((err: unknown) => {
                        const msg = err instanceof Error ? err.message : "Gagal mencatat waste";
                        toast.error(msg);
                      });
                  }}
                  disabled={isRecordingWaste}
                  type="button"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#337DBC] hover:bg-[#28669b] text-white shadow-sm shadow-[#337DBC]/30 cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
                >
                  {isRecordingWaste ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : null}
                  Simpan Catatan Waste
                </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardStatistik;
