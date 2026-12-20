import React from "react";
import { Plus, ShoppingCart, Sparkles } from "lucide-react";

interface PengeluaranHeaderProps {
  onOpenAiScan: () => void;
  onOpenManual: () => void;
}

export const PengeluaranHeader: React.FC<PengeluaranHeaderProps> = ({
  onOpenAiScan,
  onOpenManual,
}) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-[#DC2626]/10 via-[#0066FF]/10 to-[#48C92B]/10 p-5 rounded-2xl border border-[#E2E2E2]">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl md:text-2xl font-black text-[#0A0A0A] flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-[#DC2626]" />
            Catatan Pengeluaran Harian
          </h1>
          <span className="hidden sm:inline-flex items-center gap-1 bg-[#EBF3FF] text-[#0066FF] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-[#EBF3FF]">
            <Sparkles className="w-3 h-3 text-[#0066FF]" />
            AI OCR Struk Ready
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#525252] mt-1 max-w-2xl">
          Catat setiap pembelian bahan baku, kemasan, dan operasional. Dukung
          pencatatan manual serta{" "}
          <b>pemindaian struk foto berbasis AI</b> dengan alur{" "}
          <b>Human-in-the-Loop</b> agar pembukuan kas 100% akurat.
        </p>
      </div>

      <div className="flex items-center gap-2.5 w-full sm:w-auto">
        <button
          onClick={onOpenAiScan}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-[#0066FF] to-[#0066FF] hover:from-[#0052CC] hover:to-[#0052CC] text-white font-bold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer text-xs sm:text-sm whitespace-nowrap"
          style={{ WebkitTapHighlightColor: "transparent" }}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>✨ Scan Struk AI</span>
        </button>

        <button
          onClick={onOpenManual}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer text-xs sm:text-sm whitespace-nowrap"
          style={{ WebkitTapHighlightColor: "transparent" }}
        >
          <Plus className="w-4 h-4" />
          <span>+ Catat Manual</span>
        </button>
      </div>
    </div>
  );
};
