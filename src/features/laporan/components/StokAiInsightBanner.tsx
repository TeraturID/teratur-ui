import React from "react";
import { Button } from "antd";
import { ChevronRight, Sparkles } from "lucide-react";

interface StokAiInsightBannerProps {
  onViewReorder: () => void;
}

export const StokAiInsightBanner: React.FC<StokAiInsightBannerProps> = ({
  onViewReorder,
}) => (
  <div className="bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#337DBC] text-white p-5 rounded-2xl shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-700">
    <div className="flex items-start gap-3">
      <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl text-[#84C163] shrink-0 border border-white/10">
        <Sparkles className="w-6 h-6 animate-pulse" />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-sm text-[#84C163] uppercase tracking-wide">
            Analisis AI Teratur
          </span>
          <span className="bg-[#84C163]/20 text-[#84C163] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#84C163]/30">
            Real-Time Restock Alert
          </span>
        </div>
        <p className="text-sm font-medium mt-1 leading-relaxed text-slate-200">
          Perhatian:{" "}
          <strong className="text-white">Susu UHT Full Cream (1L)</strong>{" "}
          dan <strong className="text-white">Sedotan Bio-Plastic</strong>{" "}
          diperkirakan akan{" "}
          <span className="text-[#FF8A8A] font-bold">
            habis dalam 1 hari
          </span>{" "}
          berdasarkan kecepatan transaksi saat ini. Segera pesan ke
          supplier!
        </p>
      </div>
    </div>

    <Button
      type="primary"
      style={{ backgroundColor: "#84C163", borderColor: "#84C163" }}
      className="rounded-xl font-bold shrink-0 flex items-center gap-2 text-slate-900 hover:!bg-[#75b254]"
      onClick={onViewReorder}
    >
      Lihat Daftar Re-Order <ChevronRight className="w-4 h-4" />
    </Button>
  </div>
);
