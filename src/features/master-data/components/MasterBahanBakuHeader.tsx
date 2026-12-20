import React from "react";
import { Plus, Package } from "lucide-react";

interface MasterBahanBakuHeaderProps {
  onOpenAdd: () => void;
}

export const MasterBahanBakuHeader: React.FC<MasterBahanBakuHeaderProps> = ({
  onOpenAdd,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#48C92B]/10 to-[#0066FF]/10 p-5 rounded-2xl border border-[#E2E2E2]">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A0A0A] flex items-center gap-2">
          <Package className="w-6 h-6 text-[#1D7F0E]" />
          Master Bahan Baku
        </h1>
        <p className="text-sm text-[#525252]">
          Kelola data bahan mentah, komponen racikan, serta info pemasok (Terhubung ke Sistem Backend)
        </p>
      </div>
      <button
        onClick={onOpenAdd}
        className="flex items-center gap-2 bg-[#48C92B] hover:bg-[#1D7F0E] text-[#0A0A0A] hover:text-white font-semibold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer"
      >
        <Plus className="w-4 h-4" /> Tambah Bahan Baku
      </button>
    </div>
  );
};
