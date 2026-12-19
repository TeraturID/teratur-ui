import React from "react";
import { Filter, Search } from "lucide-react";

interface InventoryFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedTipe: string;
  onTipeChange: (value: string) => void;
}

export const InventoryFilterBar: React.FC<InventoryFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedTipe,
  onTipeChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm">
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
        <input
          type="text"
          placeholder="Cari SKU atau nama barang inventaris..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#337DBC] transition"
        />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Filter className="w-4 h-4 text-[#64748B]" />
        <select
          value={selectedTipe}
          onChange={(e) => onTipeChange(e.target.value)}
          className="w-full sm:w-auto text-sm border border-[#E2E8F0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#337DBC]"
        >
          <option value="All">Semua Tipe Barang</option>
          <option value="Bahan Baku">Bahan Baku</option>
          <option value="Barang Jadi / Produk">Barang Jadi / Produk</option>
        </select>
      </div>
    </div>
  );
};
