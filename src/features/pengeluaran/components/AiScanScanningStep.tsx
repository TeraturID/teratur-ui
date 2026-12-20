import React from "react";
import { Sparkles } from "lucide-react";

export const AiScanScanningStep: React.FC = () => {
  return (
    <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
      <div className="relative">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#0066FF] to-[#0066FF] flex items-center justify-center text-white shadow-xl animate-pulse">
          <Sparkles className="w-10 h-10 text-amber-300 animate-spin" />
        </div>
        <div className="absolute -inset-2 rounded-3xl border-2 border-[#0066FF]/40 animate-ping pointer-events-none" />
      </div>
      <div>
        <h3 className="text-base font-black text-[#0A0A0A]">
          AI Vision OCR Sedang Memproses Struk...
        </h3>
        <p className="text-xs text-[#525252] max-w-sm mt-1">
          Mengekstrak tanggal nota, nama pemasok, nama barang, harga satuan,
          dan nominal total secara otomatis...
        </p>
      </div>
      <div className="w-48 bg-[#F6F6F6] h-2 rounded-full overflow-hidden">
        <div className="bg-gradient-to-r from-[#0066FF] to-[#0066FF] h-full w-full animate-progress" />
      </div>
    </div>
  );
};
