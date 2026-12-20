import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { PengeluaranHeader } from "@/features/pengeluaran/components/PengeluaranHeader";
import { PengeluaranKpiCards } from "@/features/pengeluaran/components/PengeluaranKpiCards";
import { PengeluaranFilters } from "@/features/pengeluaran/components/PengeluaranFilters";
import { PengeluaranTable } from "@/features/pengeluaran/components/PengeluaranTable";
import { ExpenseFormModal } from "@/features/pengeluaran/components/ExpenseFormModal";
import { ReceiptPreviewModal } from "@/features/pengeluaran/components/ReceiptPreviewModal";
import { usePengeluaranList } from "@/features/pengeluaran/hooks/usePengeluaranList";
import { usePengeluaranModal } from "@/features/pengeluaran/hooks/usePengeluaranModal";

export const PengeluaranContent: React.FC = () => {
  const list = usePengeluaranList();
  const modal = usePengeluaranModal({
    createExpense: list.createExpense,
    updateExpense: list.updateExpense,
  });

  return (
    <div className="space-y-5">
      <PengeluaranHeader onOpenManual={modal.handleOpenManual} />

      <PengeluaranKpiCards
        data={list.data}
        totalHariIni={list.totalHariIni}
        totalKemarin={list.totalKemarin}
        totalBelumBayar={list.totalBelumBayar}
        trxHariIni={list.trxHariIni}
      />

      <PengeluaranFilters
        filterTanggal={list.filterTanggal}
        onFilterTanggalChange={list.setFilterTanggal}
        searchQuery={list.searchQuery}
        onSearchChange={list.setSearchQuery}
        filterKategori={list.filterKategori}
        onFilterKategoriChange={list.setFilterKategori}
      />

      {list.isError && (
        <div className="flex items-center justify-between gap-3 bg-[#FEE2E2] border border-[#FCA5A5] text-[#B91C1C] px-4 py-3 rounded-xl text-xs font-semibold">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {list.errorMessage}
          </span>
          <button
            onClick={list.onRetry}
            className="inline-flex items-center gap-1.5 bg-white border border-[#FCA5A5] px-2.5 py-1.5 rounded-lg hover:bg-[#FEF2F2] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Coba Lagi
          </button>
        </div>
      )}

      <PengeluaranTable
        filtered={list.filtered}
        isLoading={list.isLoading}
        onPreview={modal.setPreviewItem}
        onEdit={modal.handleOpenEdit}
        onDelete={list.handleDelete}
      />

      <ExpenseFormModal modal={modal} />

      <ReceiptPreviewModal
        previewItem={modal.previewItem}
        onClose={() => modal.setPreviewItem(null)}
      />
    </div>
  );
};
