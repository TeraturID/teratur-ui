import React from "react";
import { Filter, Search } from "lucide-react";

interface MasterBahanBakuFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedKategori: string;
  onKategoriChange: (value: string) => void;
}

export const MasterBahanBakuFilters: React.FC<MasterBahanBakuFiltersProps> = ({
  searchQuery,
  onSearchChange,
  selectedKategori,
  onKategoriChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm">
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
        <input
          type="text"
          placeholder="Cari SKU atau nama bahan..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#337DBC] transition"
        />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Filter className="w-4 h-4 text-[#64748B]" />
        <select
          value={selectedKategori}
          onChange={(e) => onKategoriChange(e.target.value)}
          className="w-full sm:w-auto text-sm border border-[#E2E8F0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#337DBC]"
        >
          <option value="All">Semua Kategori</option>
          <option value="Susu & Olahan">Susu & Olahan</option>
          <option value="Biji Kopi">Biji Kopi</option>
          <option value="Sirup & Pemanis">Sirup & Pemanis</option>
          <option value="Kemasan">Kemasan</option>
          <option value="Bubuk Flavor">Bubuk Flavor</option>
        </select>
      </div>
    </div>
  );
};
