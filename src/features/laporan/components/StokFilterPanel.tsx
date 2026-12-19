import React from "react";
import { Input, Select } from "antd";
import { Search, ShoppingCart } from "lucide-react";
import type { StockTab } from "../types";

interface StokFilterPanelProps {
  activeTab: StockTab;
  onTabChange: (tab: StockTab) => void;
  itemsLength: number;
  filteredLength: number;
  barangPerluReorder: number;
  search: string;
  selectedKategori: string;
  selectedStatus: string;
  onSearchChange: (value: string) => void;
  onKategoriChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export const StokFilterPanel: React.FC<StokFilterPanelProps> = ({
  activeTab,
  onTabChange,
  itemsLength,
  filteredLength,
  barangPerluReorder,
  search,
  selectedKategori,
  selectedStatus,
  onSearchChange,
  onKategoriChange,
  onStatusChange,
}) => (
  <>
    {/* Navigation Tabs */}
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onTabChange("semua")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
            activeTab === "semua"
              ? "bg-[#337DBC] text-white shadow-sm"
              : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
          }`}
        >
          Semua Persediaan ({itemsLength})
        </button>

        <button
          onClick={() => onTabChange("reorder")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
            activeTab === "reorder"
              ? "bg-[#EA580C] text-white shadow-sm"
              : "bg-orange-50 text-[#EA580C] hover:bg-orange-100"
          }`}
        >
          <ShoppingCart className="w-3.5 h-3.5" /> Recommended Re-Order (
          {barangPerluReorder})
        </button>
      </div>

      <div className="text-xs text-[#94A3B8] font-medium">
        Menampilkan{" "}
        <span className="font-bold text-[#1E293B]">
          {filteredLength}
        </span>{" "}
        dari {itemsLength} item
      </div>
    </div>

    {/* Filters Controls */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <Input
        prefix={<Search className="w-4 h-4 text-[#94A3B8]" />}
        placeholder="Cari nama barang, kode SKU, atau supplier..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="rounded-xl border-[#E9EDF3]"
        allowClear
      />

      <Select
        value={selectedKategori}
        onChange={(val) => onKategoriChange(val)}
        className="w-full rounded-xl"
        options={[
          { value: "All", label: "Semua Kategori" },
          { value: "Bahan Baku", label: "Bahan Baku" },
          { value: "Bahan Tambahan", label: "Bahan Tambahan" },
          { value: "Kemasan", label: "Kemasan & Packaging" },
        ]}
      />

      <Select
        value={selectedStatus}
        onChange={(val) => onStatusChange(val)}
        className="w-full rounded-xl"
        options={[
          { value: "All", label: "Semua Status Stok" },
          { value: "Aman", label: "🟢 Stok Aman" },
          { value: "Menipis", label: "🟡 Stok Menipis" },
          { value: "Kritis", label: "🔴 Stok Kritis" },
          { value: "Overstock", label: "🔵 Overstock" },
        ]}
      />
    </div>
  </>
);
