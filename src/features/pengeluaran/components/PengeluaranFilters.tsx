import React from "react";
import { Filter, Search } from "lucide-react";
import { KATEGORI_OPTIONS } from "@/features/pengeluaran/data/constants";

interface PengeluaranFiltersProps {
  filterTanggal: string;
  onFilterTanggalChange: (value: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filterKategori: string;
  onFilterKategoriChange: (value: string) => void;
}

export const PengeluaranFilters: React.FC<PengeluaranFiltersProps> = ({
  filterTanggal,
  onFilterTanggalChange,
  searchQuery,
  onSearchChange,
  filterKategori,
  onFilterKategoriChange,
}) => {
  return (
    <div className="bg-white p-3 sm:p-4 rounded-xl border border-[#E2E2E2] shadow-sm flex flex-col sm:flex-row gap-3">
      <div className="flex gap-1.5 bg-[#F6F6F6] p-1 rounded-xl border border-[#E2E2E2]">
        {[
          { key: "hari-ini", label: "Hari Ini" },
          { key: "kemarin", label: "Kemarin" },
          { key: "semua", label: "Semua" },
        ].map((btn) => (
          <button
            key={btn.key}
            onClick={() => onFilterTanggalChange(btn.key)}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
              filterTanggal === btn.key
                ? "bg-white text-[#DC2626] shadow-sm"
                : "text-[#525252] hover:text-[#0A0A0A]"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#525252]" />
        <input
          type="text"
          placeholder="Cari nama barang atau pemasok..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm border border-[#E2E2E2] rounded-lg focus:outline-none focus:border-[#DC2626] transition"
        />
      </div>

      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-[#525252] shrink-0" />
        <select
          value={filterKategori}
          onChange={(e) => onFilterKategoriChange(e.target.value)}
          className="text-sm border border-[#E2E2E2] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#DC2626] w-full sm:w-auto"
        >
          <option value="All">Semua Kategori</option>
          {KATEGORI_OPTIONS.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
