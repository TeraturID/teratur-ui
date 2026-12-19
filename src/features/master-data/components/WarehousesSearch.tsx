import React from "react";
import { Search } from "lucide-react";

interface WarehousesSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export const WarehousesSearch: React.FC<WarehousesSearchProps> = ({
  search,
  onSearchChange,
}) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs max-w-md">
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Cari nama gudang, kode, atau PIC..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#337DBC]/30 focus:border-[#337DBC]"
        />
      </div>
    </div>
  );
};
