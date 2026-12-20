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
    <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-xl border border-[#E2E2E2] shadow-sm">
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#525252]" />
        <input
          type="text"
          placeholder="Cari SKU atau nama barang inventaris..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm border border-[#E2E2E2] rounded-lg focus:outline-none focus:border-[#0066FF] transition"
        />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Filter className="w-4 h-4 text-[#525252]" />
        <select
          value={selectedTipe}
          onChange={(e) => onTipeChange(e.target.value)}
          className="w-full sm:w-auto text-sm border border-[#E2E2E2] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#0066FF]"
        >
          <option value="All">Semua Tipe Barang</option>
          <option value="Bahan Baku">Bahan Baku</option>
          <option value="Barang Jadi / Produk">Barang Jadi / Produk</option>
        </select>
      </div>
    </div>
  );
};
