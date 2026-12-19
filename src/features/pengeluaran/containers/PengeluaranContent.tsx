import React from "react";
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
  const modal = usePengeluaranModal({ createExpense: list.createExpense });

  return (
    <div className="space-y-5">
      <PengeluaranHeader
        onOpenAiScan={modal.handleOpenAiScan}
        onOpenManual={modal.handleOpenManual}
      />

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

      <PengeluaranTable
        filtered={list.filtered}
        onPreview={modal.setPreviewItem}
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
