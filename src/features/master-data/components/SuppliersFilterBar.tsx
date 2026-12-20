import React from "react";
import { Search } from "lucide-react";

interface SuppliersFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export const SuppliersFilterBar: React.FC<SuppliersFilterBarProps> = ({
  search,
  onSearchChange,
}) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-[#E2E2E2]/80 shadow-xs">
      <div className="relative w-full sm:max-w-md">
        <Search className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Cari supplier, telepon, email, atau catatan..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-[#E2E2E2] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF]"
        />
      </div>
    </div>
  );
};
