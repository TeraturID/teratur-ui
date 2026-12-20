import React from "react";
import { Button } from "antd";
import { ChevronRight, Sparkles } from "lucide-react";
import type { StockItem } from "../types";

interface StokAiInsightBannerProps {
  reorderItems: StockItem[];
  onViewReorder: () => void;
}

const formatDays = (days: number | null) =>
  days === null ? null : `~${days} hari`;

export const StokAiInsightBanner: React.FC<StokAiInsightBannerProps> = ({
  reorderItems,
  onViewReorder,
}) => {
  const topItems = reorderItems.slice(0, 2);
  const days = topItems
    .map((item) => item.estimasiHabisHari)
    .filter((value): value is number => value !== null);
  const minDays = days.length > 0 ? Math.min(...days) : null;
  const names = topItems.map((item) => item.namaBarang);

  return (
    <div className="bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A] to-[#0066FF] text-white p-5 rounded-2xl shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#262626]">
      <div className="flex items-start gap-3">
        <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl text-[#48C92B] shrink-0 border border-white/10">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm text-[#48C92B] uppercase tracking-wide">
              Analisis Stok Teratur
            </span>
            <span className="bg-[#48C92B]/20 text-[#48C92B] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#48C92B]/30">
              Real-Time Restock Alert
            </span>
          </div>
          {topItems.length === 0 ? (
            <p className="text-sm font-medium mt-1 leading-relaxed text-[#E2E2E2]">
              Tidak ada barang yang menyentuh batas Re-Order Point saat ini.
            </p>
          ) : (
            <p className="text-sm font-medium mt-1 leading-relaxed text-[#E2E2E2]">
              Perhatian:{" "}
              <strong className="text-white">{names.join(" dan ")}</strong>{" "}
              menyentuh batas Re-Order Point
              {minDays !== null && (
                <>
                  {" "}
                  dan diperkirakan habis dalam{" "}
                  <span className="text-[#FEE2E2] font-bold">
                    {formatDays(minDays)}
                  </span>
                </>
              )}
              . Segera pesan ke supplier!
            </p>
          )}
        </div>
      </div>

      <Button
        type="primary"
        style={{ backgroundColor: "#48C92B", borderColor: "#48C92B" }}
        className="rounded-xl font-bold shrink-0 flex items-center gap-2 !text-[#0A0A0A] hover:!bg-[#1D7F0E] hover:!border-[#1D7F0E] hover:!text-white"
        onClick={onViewReorder}
      >
        Lihat Daftar Re-Order <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  );
};
