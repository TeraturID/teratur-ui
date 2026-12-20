import React from "react";
import { Filter, Plus, Search } from "lucide-react";

interface ProdukActionBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedKategori: string;
  onKategoriChange: (value: string) => void;
  onSwitchToCreate: () => void;
}

export const ProdukActionBar: React.FC<ProdukActionBarProps> = ({
  searchQuery,
  onSearchChange,
  categories,
  selectedKategori,
  onKategoriChange,
  onSwitchToCreate,
}) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari menu berdasarkan nama atau SKU..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[#E2E2E2] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#525252]" />
          <select
            value={selectedKategori}
            onChange={(e) => onKategoriChange(e.target.value)}
            className="border border-[#E2E2E2] rounded-xl px-3 py-2 text-sm text-[#525252] bg-white focus:outline-none focus:border-[#0066FF]"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "Semua Kategori" : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onSwitchToCreate}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#48C92B] hover:bg-[#1D7F0E] text-[#0A0A0A] hover:text-white font-bold text-sm rounded-xl shadow-sm transition active:scale-95 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        Kalkulasi Menu Baru
      </button>
    </div>
  );
};
