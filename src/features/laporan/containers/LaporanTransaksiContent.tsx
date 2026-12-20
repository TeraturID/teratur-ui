import React, { useState } from "react";
import { Alert, Table, type MenuProps } from "antd";
import type { Dayjs } from "dayjs";
import { FileSpreadsheet, FileText } from "lucide-react";
import { useSales } from "@/features/laporan/hooks/useSales";
import { ExportReportModal } from "@/features/laporan/components/ExportReportModal";
import type { TransactionRecord } from "../types";
import {
  mapSalesToTransactions,
  toApiOrderType,
  toApiPaymentMethod,
} from "../data/transaksiMappers";
import {
  filterTransactions,
  summarizeTransactions,
} from "../data/transaksiHelpers";
import { LaporanTransaksiHeader } from "../components/LaporanTransaksiHeader";
import { TransaksiKpiCards } from "../components/TransaksiKpiCards";
import { TransaksiFilters } from "../components/TransaksiFilters";
import { createTransaksiColumns } from "../components/transaksiColumns";
import { TransactionDetailModal } from "../components/TransactionDetailModal";

export const LaporanTransaksiContent: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedMetode, setSelectedMetode] = useState<string>("All");
  const [selectedTipe, setSelectedTipe] = useState<string>("All");
  const [dateRange, setDateRange] = useState<
    [Dayjs | null, Dayjs | null] | null
  >(null);
  const [selectedTxDetail, setSelectedTxDetail] =
    useState<TransactionRecord | null>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<"xlsx" | "pdf">("xlsx");

  const from = dateRange?.[0]?.format("YYYY-MM-DD");
  const to = dateRange?.[1]?.format("YYYY-MM-DD");

  // Koneksi BE via useSales
  const { sales, isLoading, isError } = useSales({
    search: search || undefined,
    from,
    to,
    limit: 100,
  });

  const transactions = mapSalesToTransactions(sales);
  const {
    totalOmset,
    totalTransaksi,
    rataRataOmset,
    totalDiskon,
    lunasCount,
  } = summarizeTransactions(transactions);
  const filteredData = filterTransactions(
    transactions,
    search,
    selectedMetode,
    selectedTipe,
  );

  const exportMenuItems: MenuProps["items"] = [
    {
      key: "excel",
      icon: <FileSpreadsheet className="w-4 h-4 text-[#1D7F0E]" />,
      label: "Export Laporan Excel (.xlsx)",
      onClick: () => {
        setExportFormat("xlsx");
        setIsExportModalOpen(true);
      },
    },
    {
      key: "pdf",
      icon: <FileText className="w-4 h-4 text-[#DC2626]" />,
      label: "Export Laporan PDF (.pdf)",
      onClick: () => {
        setExportFormat("pdf");
        setIsExportModalOpen(true);
      },
    },
  ];

  const columns = createTransaksiColumns(setSelectedTxDetail);

  return (
    <div className="space-y-6 mx-auto">
      {/* Header Page */}
      <LaporanTransaksiHeader
        exportMenuItems={exportMenuItems}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {/* KPI Stats Cards */}
      <TransaksiKpiCards
        totalOmset={totalOmset}
        totalTransaksi={totalTransaksi}
        rataRataOmset={rataRataOmset}
        totalDiskon={totalDiskon}
        lunasCount={lunasCount}
      />

      {/* Main Table Container */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2] shadow-sm space-y-4">
        {isError && (
          <Alert
            type="error"
            showIcon
            message="Gagal memuat laporan transaksi dari server."
            className="rounded-xl"
          />
        )}
        {/* Filters */}
        <TransaksiFilters
          search={search}
          selectedMetode={selectedMetode}
          selectedTipe={selectedTipe}
          onSearchChange={setSearch}
          onMetodeChange={setSelectedMetode}
          onTipeChange={setSelectedTipe}
        />

        {/* Table */}
        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          loading={isLoading}
          pagination={{ pageSize: 10, showSizeChanger: true }}
          className="border border-[#E2E2E2] rounded-xl overflow-hidden"
          scroll={{ x: 750 }}
        />
      </div>

      {/* MODAL STRUK DETAIL */}
      <TransactionDetailModal
        selectedTxDetail={selectedTxDetail}
        onClose={() => setSelectedTxDetail(null)}
      />

      {/* Modal Ekspor Laporan */}
      <ExportReportModal
        open={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        reportTitle="Laporan Transaksi Penjualan Kasir"
        defaultFormat={exportFormat}
        totalRows={filteredData.length}
        filters={{
          search: search || undefined,
          paymentMethod: toApiPaymentMethod(selectedMetode),
          orderType: toApiOrderType(selectedTipe),
        }}
      />
    </div>
  );
};
