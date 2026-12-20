import React from "react";
import { AlertTriangle, ArrowDownRight, Warehouse } from "lucide-react";
import type { InventoryItem } from "@/features/inventori/types";

interface InventorySummaryCardsProps {
  displayInventory: InventoryItem[];
}

export const InventorySummaryCards: React.FC<InventorySummaryCardsProps> = ({
  displayInventory,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded-xl border border-[#E2E2E2] shadow-sm flex items-center gap-4">
        <div className="p-3 bg-[#ECFAE9] text-[#1D7F0E] rounded-xl">
          <Warehouse className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs text-[#525252] font-medium">
            Total Item Inventaris
          </p>
          <p className="text-xl font-bold text-[#0A0A0A]">
            {displayInventory.length} Item
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-[#E2E2E2] shadow-sm flex items-center gap-4">
        <div className="p-3 bg-[#FEF3C7] text-[#D97706] rounded-xl">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs text-[#525252] font-medium">
            Stok Menipis Alert
          </p>
          <p className="text-xl font-bold text-[#D97706]">
            {displayInventory.filter((i) => i.statusStok === "Menipis").length}{" "}
            Item
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-[#E2E2E2] shadow-sm flex items-center gap-4">
        <div className="p-3 bg-[#FEE2E2] text-[#DC2626] rounded-xl">
          <ArrowDownRight className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs text-[#525252] font-medium">
            Habis / Perlu Reorder
          </p>
          <p className="text-xl font-bold text-[#DC2626]">
            {
              displayInventory.filter(
                (i) => i.statusStok === "Kritis / Habis",
              ).length
            }{" "}
            Item
          </p>
        </div>
      </div>
    </div>
  );
};
