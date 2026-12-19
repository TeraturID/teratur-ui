import React, { useState } from "react";
import { useDashboard } from "@/features/dashboard/hooks/useDashboard";
import { useOutlets } from "@/features/core/hooks/useOutlets";
import { useIngredients } from "@/features/core/hooks/useIngredients";
import { useActiveShift } from "@/features/core/hooks/useShifts";
import { useWasteForm } from "@/features/dashboard/hooks/useWasteForm";
import { timeRangeToApiRange } from "../utils/dashboardHelpers";
import {
  buildFinancialChart,
  buildKpiStats,
  buildLowStockItems,
  buildRecentTransactions,
  sortMenuPerformance,
} from "../data/dashboardMappers";
import type { DashboardMenuFilter } from "../types";
import { DashboardLoadingState } from "../components/DashboardLoadingState";
import { DashboardErrorState } from "../components/DashboardErrorState";
import { DashboardHeader } from "../components/DashboardHeader";
import { DashboardKpiGrid } from "../components/DashboardKpiGrid";
import { DashboardFinancialChartCard } from "../components/DashboardFinancialChartCard";
import { DashboardFinancialSummaryCard } from "../components/DashboardFinancialSummaryCard";
import { DashboardLowStockCard } from "../components/DashboardLowStockCard";
import { DashboardWasteCard } from "../components/DashboardWasteCard";
import { DashboardMenuPerformanceCard } from "../components/DashboardMenuPerformanceCard";
import { DashboardRecentTransactionsCard } from "../components/DashboardRecentTransactionsCard";
import { DashboardWasteModal } from "../components/DashboardWasteModal";

export const DashboardContent: React.FC = () => {
  const [timeRange, setTimeRange] = useState<string>("bulan");
  const [selectedStockModal, setSelectedStockModal] = useState<boolean>(false);
  const [selectedMenuFilter, setSelectedMenuFilter] =
    useState<DashboardMenuFilter>("terlaris");

  // ── Hooks ───────────────────────────────────────────────────────────────
  const apiRange = timeRangeToApiRange(timeRange);
  const {
    dashboardData,
    isLoading,
    isError,
    refetch,
    recordWaste,
    isRecordingWaste,
  } = useDashboard({ range: apiRange });

  const { ingredients } = useIngredients();
  const { outlets, activeOutletId } = useOutlets();
  const activeOutlet = outlets.find((o) => o.id === activeOutletId);
  const { data: activeShift, isLoading: isLoadingShift } = useActiveShift();

  const wasteForm = useWasteForm({
    ingredients,
    recordWaste,
    isRecordingWaste,
    onRecorded: () => setSelectedStockModal(false),
  });

  // ── Derived KPI Stats from API ──────────────────────────────────────────
  const kpi = dashboardData?.kpis;
  const kpiStats = buildKpiStats(kpi);
  const chartData = dashboardData?.chart ?? [];
  const financialChart = buildFinancialChart(chartData);
  const lowStockItems = buildLowStockItems(dashboardData?.lowStock ?? []);
  const rawMenuPerf = dashboardData?.menuPerformance ?? [];
  const menuPerformance = sortMenuPerformance(rawMenuPerf, selectedMenuFilter);
  const recentTransactions = buildRecentTransactions(
    dashboardData?.recentSales ?? [],
  );

  if (isLoading) {
    return <DashboardLoadingState />;
  }

  if (isError) {
    return <DashboardErrorState onRetry={() => refetch()} />;
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen   pb-28 text-slate-800 selection:bg-[#337DBC]/10">
      <div className=" mx-auto space-y-5 sm:space-y-6">
        {/* ================= 1. EXECUTIVE HEADER ================= */}
        <DashboardHeader
          activeOutlet={activeOutlet}
          activeShift={activeShift}
          isLoadingShift={isLoadingShift}
          timeRange={timeRange}
          onTimeRangeChange={setTimeRange}
          onRefresh={() => refetch()}
        />

        {/* ================= 2. CORE FINANCIAL & OPERATIONAL KPIS ================= */}
        <DashboardKpiGrid kpiStats={kpiStats} />

        {/* ================= 3. GRAFIK KEUANGAN & CASH SUMMARY ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          <DashboardFinancialChartCard
            kpi={kpi}
            financialChart={financialChart}
          />
          <DashboardFinancialSummaryCard kpi={kpi} />
        </div>

        {/* ================= 4. INVENTORY CONTROL & JUST-IN-TIME (LOW STOCK ALERT) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          <DashboardLowStockCard lowStockItems={lowStockItems} />
          <DashboardWasteCard
            wastePct={kpi?.wastePct}
            onOpenWaste={() => setSelectedStockModal(true)}
          />
        </div>

        {/* ================= 5. PERFORMA PRODUK (MENU TERLARIS & ANALISIS MARGIN HPP) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          <DashboardMenuPerformanceCard
            menuPerformance={menuPerformance}
            selectedMenuFilter={selectedMenuFilter}
            onFilterChange={setSelectedMenuFilter}
          />
          <DashboardRecentTransactionsCard
            recentTransactions={recentTransactions}
          />
        </div>

        {/* ================= MODAL: INPUT FOOD WASTE / SELISIH OPNAME ================= */}
        {selectedStockModal && (
          <DashboardWasteModal
            ingredients={ingredients}
            wasteItemId={wasteForm.wasteItemId}
            onWasteItemIdChange={wasteForm.setWasteItemId}
            wasteQty={wasteForm.wasteQty}
            onWasteQtyChange={wasteForm.setWasteQty}
            wasteReason={wasteForm.wasteReason}
            onWasteReasonChange={wasteForm.setWasteReason}
            wasteNotes={wasteForm.wasteNotes}
            onWasteNotesChange={wasteForm.setWasteNotes}
            onSubmit={wasteForm.submitWaste}
            onClose={() => setSelectedStockModal(false)}
            isRecordingWaste={wasteForm.isRecordingWaste}
          />
        )}
      </div>
    </div>
  );
};
