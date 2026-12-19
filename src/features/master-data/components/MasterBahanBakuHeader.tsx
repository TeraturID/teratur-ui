import React from "react";
import { Plus, Package } from "lucide-react";

interface MasterBahanBakuHeaderProps {
  onOpenAdd: () => void;
}

export const MasterBahanBakuHeader: React.FC<MasterBahanBakuHeaderProps> = ({
  onOpenAdd,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#84C163]/10 to-[#337DBC]/10 p-5 rounded-2xl border border-[#E9EDF3]">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] flex items-center gap-2">
          <Package className="w-6 h-6 text-[#84C163]" />
          Master Bahan Baku
        </h1>
        <p className="text-sm text-[#64748B]">
          Kelola data bahan mentah, komponen racikan, serta info pemasok (Terhubung ke Sistem Backend)
        </p>
      </div>
      <button
        onClick={onOpenAdd}
        className="flex items-center gap-2 bg-[#84C163] hover:bg-[#73b052] text-white font-semibold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer"
      >
        <Plus className="w-4 h-4" /> Tambah Bahan Baku
      </button>
    </div>
  );
};
