import React from "react";
import { Sparkles } from "lucide-react";

export const AiScanScanningStep: React.FC = () => {
  return (
    <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
      <div className="relative">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#337DBC] to-[#4F46E5] flex items-center justify-center text-white shadow-xl animate-pulse">
          <Sparkles className="w-10 h-10 text-amber-300 animate-spin" />
        </div>
        <div className="absolute -inset-2 rounded-3xl border-2 border-[#4F46E5]/40 animate-ping pointer-events-none" />
      </div>
      <div>
        <h3 className="text-base font-black text-[#1E293B]">
          AI Vision OCR Sedang Memproses Struk...
        </h3>
        <p className="text-xs text-[#64748B] max-w-sm mt-1">
          Mengekstrak tanggal nota, nama pemasok, nama barang, harga satuan,
          dan nominal total secara otomatis...
        </p>
      </div>
      <div className="w-48 bg-slate-100 h-2 rounded-full overflow-hidden">
        <div className="bg-gradient-to-r from-[#337DBC] to-[#4F46E5] h-full w-full animate-progress" />
      </div>
    </div>
  );
};
