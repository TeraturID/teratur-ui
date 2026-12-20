import React from "react";
import { Plus, Warehouse } from "lucide-react";

interface InventoryHeaderProps {
  onOpenAdjustment: () => void;
}

export const InventoryHeader: React.FC<InventoryHeaderProps> = ({
  onOpenAdjustment,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#0066FF]/10 to-[#48C92B]/10 p-5 rounded-2xl border border-[#E2E2E2]">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A0A0A] flex items-center gap-2">
          <Warehouse className="w-6 h-6 text-[#0066FF]" />
          Master Persediaan & Stok (Inventory)
        </h1>
        <p className="text-sm text-[#525252]">
          Monitoring posisi stok gudang, penyesuaian opnam, dan batas minimum
          alert
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onOpenAdjustment}
          className="flex items-center gap-2 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer text-sm"
        >
          <Plus className="w-4 h-4" /> Adjustment / Transaksi Stok
        </button>
      </div>
    </div>
  );
};
