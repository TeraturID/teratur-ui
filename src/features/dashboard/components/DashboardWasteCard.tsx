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
  <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4">
    <div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Food Waste Management
        </span>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
            (wastePct ?? 0) <= 1.5
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-rose-50 text-rose-700 border-rose-200"
          }`}
        >
          {(wastePct ?? 0) <= 1.5 ? "Terkontrol Baik" : "Perlu Perhatian"}
        </span>
      </div>
      <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
        Monitoring Efisiensi Dapur
      </p>
      <p className="text-xs text-slate-500 mt-1">
        Mencatat bahan expired, rusak, salah resep, dan selisih stok
        opname harian.
      </p>
    </div>

    <div className="space-y-3">
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-600">
          Waste Rusak / Tumpah
        </span>
        <span className="text-xs font-bold text-slate-900">
          Rp 180.000
        </span>
      </div>
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-600">
          Bahan Expired
        </span>
        <span className="text-xs font-bold text-slate-900">
          Rp 140.000
        </span>
      </div>
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-600">
          Selisih Opname / Selisih Kasir
        </span>
        <span className="text-xs font-bold text-emerald-600">
          Rp 0 (Akurat)
        </span>
      </div>
    </div>

    <div className="p-3 rounded-xl bg-[#337DBC]/5 border border-[#337DBC]/20 text-xs text-[#337DBC]">
      <strong>Total Food Waste Rasio:</strong> 0.28% dari omset (Di
      bawah batas toleransi F&B nasional: 1.5%).
    </div>

    <button
      onClick={() => {
        onOpenWaste();
        toast.info("Membuka form pencatatan waste & selisih opname");
      }}
      className="w-full py-2 bg-[#84C163] hover:bg-[#72a953] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
    >
      + Catat Bahan Waste / Rusak
    </button>
  </div>
);
