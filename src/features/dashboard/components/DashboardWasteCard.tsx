import React from "react";
import { toast } from "sonner";

interface DashboardWasteCardProps {
  wastePct: number | undefined;
  onOpenWaste: () => void;
}

export const DashboardWasteCard: React.FC<DashboardWasteCardProps> = ({
  wastePct,
  onOpenWaste,
}) => (
  <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-sm flex flex-col justify-between gap-4">
    <div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-[#525252]">
          Food Waste Management
        </span>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
            (wastePct ?? 0) <= 1.5
              ? "bg-[#ECFAE9] text-[#1D7F0E] border-[#48C92B]/30"
              : "bg-rose-50 text-rose-700 border-rose-200"
          }`}
        >
          {(wastePct ?? 0) <= 1.5 ? "Terkontrol Baik" : "Perlu Perhatian"}
        </span>
      </div>
      <p className="text-base sm:text-lg font-extrabold text-[#0A0A0A] mt-0.5">
        Monitoring Efisiensi Dapur
      </p>
      <p className="text-xs text-[#525252] mt-1">
        Mencatat bahan expired, rusak, salah resep, dan selisih stok
        opname harian.
      </p>
    </div>

    <div className="space-y-3">
      <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] flex items-center justify-between">
        <span className="text-xs font-semibold text-[#525252]">
          Waste Rusak / Tumpah
        </span>
        <span className="text-xs font-bold text-[#0A0A0A]">
          Rp 180.000
        </span>
      </div>
      <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] flex items-center justify-between">
        <span className="text-xs font-semibold text-[#525252]">
          Bahan Expired
        </span>
        <span className="text-xs font-bold text-[#0A0A0A]">
          Rp 140.000
        </span>
      </div>
      <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] flex items-center justify-between">
        <span className="text-xs font-semibold text-[#525252]">
          Selisih Opname / Selisih Kasir
        </span>
        <span className="text-xs font-bold text-[#1D7F0E]">
          Rp 0 (Akurat)
        </span>
      </div>
    </div>

    <div className="p-3 rounded-xl bg-[#0066FF]/5 border border-[#0066FF]/20 text-xs text-[#0066FF]">
      <strong>Total Food Waste Rasio:</strong> 0.28% dari omset (Di
      bawah batas toleransi F&B nasional: 1.5%).
    </div>

    <button
      onClick={() => {
        onOpenWaste();
        toast.info("Membuka form pencatatan waste & selisih opname");
      }}
      className="w-full py-2 bg-[#48C92B] hover:bg-[#1D7F0E] text-[#0A0A0A] hover:text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
    >
      + Catat Bahan Waste / Rusak
    </button>
  </div>
);
