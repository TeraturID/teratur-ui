import React, { useState } from "react";
import { Alert, Table, message, type MenuProps } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { FileSpreadsheet } from "lucide-react";
import { useStockReport } from "@/features/laporan/hooks/useReports";
import type { StockTab } from "../types";
import { mapStockReportItems } from "../data/stockMappers";
import {
  buildStockCsv,
  filterStockItems,
  getReorderItems,
  summarizeStockItems,
} from "../data/stockHelpers";
import { LaporanStokHeader } from "../components/LaporanStokHeader";
import { StokKpiCards } from "../components/StokKpiCards";
import { StokAiInsightBanner } from "../components/StokAiInsightBanner";
import { StokFilterPanel } from "../components/StokFilterPanel";
import { stockColumns } from "../components/stockColumns";

export const LaporanStokContent: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [activeTab, setActiveTab] = useState<StockTab>("semua");
  const [dateRange, setDateRange] = useState<
    [Dayjs | null, Dayjs | null] | null
  >(null);

  const from = dateRange?.[0]?.format("YYYY-MM-DD");
  const to = dateRange?.[1]?.format("YYYY-MM-DD");

  // Koneksi BE via useStockReport
  const {
    data: stockReportRes,
    isLoading,
    isError,
  } = useStockReport({
    search: search || undefined,
    from,
    to,
    limit: 100,
  });

  const items = mapStockReportItems(stockReportRes?.data);
  const { totalBarang, totalNilaiStok, stokKritisCount, barangPerluReorder } =
    summarizeStockItems(items);
  const reorderItems = getReorderItems(items);
  const filteredData = filterStockItems(
    items,
    search,
    selectedKategori,
    selectedStatus,
    activeTab,
  );

  const handleExportCsv = () => {
    if (filteredData.length === 0) {
      message.info("Tidak ada data stok untuk diekspor.");
      return;
    }
    const blob = new Blob([buildStockCsv(filteredData)], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `laporan-stok-${dayjs().format("YYYYMMDD")}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    message.success("Laporan stok berhasil diekspor ke CSV.");
  };

  const exportMenuItems: MenuProps["items"] = [
    {
      key: "csv",
      icon: <FileSpreadsheet className="w-4 h-4 text-[#1D7F0E]" />,
      label: "Export CSV (.csv)",
      onClick: handleExportCsv,
    },
  ];

  return (
    <div className="space-y-6 mx-auto">
      {/* Header Page */}
      <LaporanStokHeader
        exportMenuItems={exportMenuItems}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {/* KPI Cards */}
      <StokKpiCards
        totalNilaiStok={totalNilaiStok}
        totalBarang={totalBarang}
        barangPerluReorder={barangPerluReorder}
        stokKritisCount={stokKritisCount}
      />

      {/* Insight Banner */}
      <StokAiInsightBanner
        reorderItems={reorderItems}
        onViewReorder={() => setActiveTab("reorder")}
      />

      {/* Filter and Tab Options */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2] shadow-sm space-y-4">
        {isError && (
          <Alert
            type="error"
            showIcon
            message="Gagal memuat laporan stok dari server."
            className="rounded-xl"
          />
        )}
        <StokFilterPanel
          activeTab={activeTab}
          onTabChange={setActiveTab}
          itemsLength={items.length}
          filteredLength={filteredData.length}
          barangPerluReorder={barangPerluReorder}
          search={search}
          selectedKategori={selectedKategori}
          selectedStatus={selectedStatus}
          onSearchChange={setSearch}
          onKategoriChange={setSelectedKategori}
          onStatusChange={setSelectedStatus}
        />

        {/* Main Stock Report Table */}
        <Table
          dataSource={filteredData}
          columns={stockColumns}
          rowKey="id"
          loading={isLoading}
          pagination={{ pageSize: 10, showSizeChanger: true }}
          className="border border-[#E2E2E2] rounded-xl overflow-hidden"
          scroll={{ x: 800 }}
        />
      </div>
    </div>
  );
};
