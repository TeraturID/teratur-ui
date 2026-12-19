import React, { useState } from "react";
import { Table, type MenuProps } from "antd";
import { FileSpreadsheet, FileText } from "lucide-react";
import { useStockReport } from "@/features/laporan/hooks/useReports";
import { ExportReportModal } from "@/features/laporan/components/ExportReportModal";
import type { StockTab } from "../types";
import { mapStockReportItems } from "../data/stockMappers";
import {
  filterStockItems,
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
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<"xlsx" | "csv" | "pdf">("xlsx");

  // Koneksi BE via useStockReport
  const { data: stockReportRes } = useStockReport({
    search: search || undefined,
  });

  const items = mapStockReportItems(stockReportRes?.data);
  const { totalBarang, totalNilaiStok, stokKritisCount, barangPerluReorder } =
    summarizeStockItems(items);
  const filteredData = filterStockItems(
    items,
    search,
    selectedKategori,
    selectedStatus,
    activeTab,
  );

  const exportMenuItems: MenuProps["items"] = [
    {
      key: "csv",
      icon: <FileSpreadsheet className="w-4 h-4 text-[#2E7D32]" />,
      label: "Export Excel / CSV (.xlsx)",
      onClick: () => {
        setExportFormat("xlsx");
        setIsExportModalOpen(true);
      },
    },
    {
      key: "pdf",
      icon: <FileText className="w-4 h-4 text-[#DC2626]" />,
      label: "Export Dokumen PDF (.pdf)",
      onClick: () => {
        setExportFormat("pdf");
        setIsExportModalOpen(true);
      },
    },
  ];

  return (
    <div className="space-y-6 mx-auto">
      {/* Header Page */}
      <LaporanStokHeader exportMenuItems={exportMenuItems} />

      {/* KPI Cards */}
      <StokKpiCards
        totalNilaiStok={totalNilaiStok}
        totalBarang={totalBarang}
        barangPerluReorder={barangPerluReorder}
        stokKritisCount={stokKritisCount}
      />

      {/* AI Smart Insight Banner */}
      <StokAiInsightBanner onViewReorder={() => setActiveTab("reorder")} />

      {/* Filter and Tab Options */}
      <div className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm space-y-4">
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
          pagination={{ pageSize: 10, showSizeChanger: true }}
          className="border border-[#E9EDF3] rounded-xl overflow-hidden"
          scroll={{ x: 800 }}
        />
      </div>

      {/* Modal Ekspor Laporan Stok */}
      <ExportReportModal
        open={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        reportTitle="Laporan Persediaan Stok & Reorder Point"
        defaultFormat={exportFormat}
        totalRows={filteredData.length}
      />
    </div>
  );
};
