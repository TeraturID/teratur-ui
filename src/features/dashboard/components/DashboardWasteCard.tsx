import React from "react";
import { AlertTriangle, Package } from "lucide-react";

interface DashboardWasteCardProps {
  wasteIdr: number | undefined;
  wastePct: number | undefined;
  onOpenWaste: () => void;
}

export const DashboardWasteCard: React.FC<DashboardWasteCardProps> = ({
  wasteIdr,
  wastePct,
  onOpenWaste,
}) => {
  const pct = wastePct ?? 0;
  const isControlled = pct <= 1.5;
  const hasWaste = (wasteIdr ?? 0) > 0;

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-sm flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#525252]">
            Food Waste Management
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
              isControlled
                ? "bg-[#ECFAE9] text-[#1D7F0E] border-[#48C92B]/30"
                : "bg-rose-50 text-rose-700 border-rose-200"
            }`}
          >
            {isControlled ? "Terkontrol Baik" : "Perlu Perhatian"}
          </span>
        </div>
        <p className="text-base sm:text-lg font-extrabold text-[#0A0A0A] mt-0.5">
          Monitoring Efisiensi Dapur
        </p>
        <p className="text-xs text-[#525252] mt-1">
          Mencatat bahan expired, rusak, salah resep, dan selisih stok opname
          harian.
        </p>
      </div>

      <div className="space-y-3">
        <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] flex items-center justify-between">
          <span className="text-xs font-semibold text-[#525252]">
            Total Waste Periode Ini
          </span>
          <span className="text-xs font-bold text-[#0A0A0A]">
            {hasWaste
              ? new Intl.NumberFormat("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  maximumFractionDigits: 0,
                }).format(wasteIdr ?? 0)
              : "Belum ada"}
          </span>
        </div>
        <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] flex items-center justify-between">
          <span className="text-xs font-semibold text-[#525252]">
            Rasio Waste terhadap Omset
          </span>
          <span
            className={`text-xs font-bold ${
              isControlled ? "text-[#1D7F0E]" : "text-rose-600"
            }`}
          >
            {pct}%
          </span>
        </div>
        <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] flex items-center justify-between">
          <span className="text-xs font-semibold text-[#525252]">
            Status
          </span>
          <span
            className={`inline-flex items-center gap-1 text-xs font-bold ${
              isControlled ? "text-[#1D7F0E]" : "text-rose-600"
            }`}
          >
            {isControlled ? (
              <Package className="w-3.5 h-3.5" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5" />
            )}
            {isControlled ? "Dalam batas aman" : "Melebihi batas 1.5%"}
          </span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#0066FF]/5 border border-[#0066FF]/20 text-xs text-[#0066FF]">
        <strong>Total Food Waste Rasio:</strong> {pct}% dari omset (batas
        toleransi F&amp;B: 1.5%).
      </div>

      <button
        onClick={onOpenWaste}
        className="w-full py-2 bg-[#48C92B] hover:bg-[#1D7F0E] text-[#0A0A0A] hover:text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        + Catat Bahan Waste / Rusak
      </button>
    </div>
  );
};
