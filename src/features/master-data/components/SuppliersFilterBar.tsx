import React from "react";
import { Filter, Search } from "lucide-react";

interface SuppliersFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  categoryFilter: string;
  onCategoryChange: (value: string) => void;
}

export const SuppliersFilterBar: React.FC<SuppliersFilterBarProps> = ({
  search,
  onSearchChange,
  categories,
  categoryFilter,
  onCategoryChange,
}) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="relative flex-1 w-full sm:max-w-md">
        <Search className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Cari supplier, PIC, atau nomor kontak..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-[#E2E2E2] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF]"
        />
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Filter className="w-4 h-4 text-[#525252]" />
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="border border-[#E2E2E2] rounded-xl px-3 py-2 text-sm text-[#525252] bg-white focus:outline-none focus:border-[#0066FF] w-full sm:w-auto"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "All" ? "Semua Kategori Bahan" : c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
