import React from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ChevronRight, Package } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { LowStockUiItem } from "../types";

interface DashboardLowStockCardProps {
  lowStockItems: LowStockUiItem[];
}

export const DashboardLowStockCard: React.FC<DashboardLowStockCardProps> = ({
  lowStockItems,
}) => {
  const navigate = useNavigate();

  return (
    <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-sm overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-[#E2E2E2] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h2 className="text-base font-bold text-[#0A0A0A]">
              Peringatan Bahan Baku Menipis (Just-In-Time)
            </h2>
          </div>
          <p className="text-xs text-[#525252] mt-0.5">
            Stok berkurang otomatis dari transaksi kasir. Lakukan
            pemesanan sebelum kehabisan.
          </p>
        </div>

        <button
          onClick={() => navigate(ROUTES.DASHBOARD.PERSEDIAAN)}
          className="text-xs font-bold text-[#0066FF] flex items-center gap-0.5 hover:underline cursor-pointer self-start sm:self-auto"
        >
          Buka Master Inventory <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="divide-y divide-[#E2E2E2]">
        {lowStockItems.length === 0 && (
          <div className="p-8 text-center text-xs font-semibold text-[#525252]">
            Tidak ada bahan baku yang perlu perhatian saat ini.
          </div>
        )}
        {lowStockItems.map((item) => (
          <div
            key={item.id}
            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F6F6F6]/70 transition-colors duration-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                <Package className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                    {item.name}
                  </h4>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-rose-100 text-rose-700">
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-[#525252] mt-0.5">
                  Supplier:{" "}
                  <span className="font-medium text-[#525252]">
                    {item.supplier}
                  </span>{" "}
                  • Laju Pakai: {item.burnRate}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-5 pl-11 sm:pl-0 shrink-0">
              <div className="text-left sm:text-right">
                <div className="text-xs font-black text-rose-600">
                  Sisa: {item.currentStock}
                </div>
                <div className="text-[10px] text-[#525252]">
                  Min. Aman: {item.minStock}
                </div>
              </div>

              <button
                onClick={() => navigate(ROUTES.DASHBOARD.PERSEDIAAN)}
                className="px-3 py-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-lg text-xs font-bold transition-[translate,background-color,scale] duration-200 shadow-sm hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                {item.action}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
