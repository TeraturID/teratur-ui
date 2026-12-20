import React from "react";
import {
  BellRing,
  Scale,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import type { ChapterData } from "@/features/public/data/videoChapters";

interface VideoChapterPreviewProps {
  previewType: ChapterData["previewType"];
}

export const VideoChapterPreview: React.FC<VideoChapterPreviewProps> = ({
  previewType,
}) => {
  return (
    <div className="sm:col-span-5 h-20 sm:h-28 rounded-xl bg-[#0A0A0A]/60 border border-white/10 flex flex-col items-center justify-center gap-2 p-2.5 overflow-hidden">
      {previewType === "pos" && (
        <div className="w-full space-y-1.5">
          <div className="flex items-center justify-between text-[10px] sm:text-xs text-[#A3A3A3] bg-white/5 px-2 py-1 rounded">
            <span className="flex items-center gap-1 font-semibold">
              <ShoppingBag className="w-3 h-3 text-[#48C92B]" />
              1x Latte + Croissant
            </span>
            <span className="font-mono text-[#48C92B] font-bold">
              Rp 53.000
            </span>
          </div>
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-[#A3A3A3] px-1">
            <span>Status: Menunggu Bayar</span>
            <span className="text-[#48C92B] font-bold bg-[#48C92B]/20 px-1.5 py-0.5 rounded">
              Lunas QRIS
            </span>
          </div>
        </div>
      )}

      {previewType === "deduction" && (
        <div className="w-full space-y-1 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md bg-red-500/20 text-red-300 border border-red-500/30">
              Kopi -18g
            </span>
            <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md bg-[#0066FF]/20 text-[#EBF3FF] border border-[#0066FF]/30">
              Susu -150ml
            </span>
          </div>
          <p className="text-[9px] sm:text-[10px] text-[#48C92B] font-mono font-medium mt-1">
            <Scale className="w-3 h-3 inline mr-1 text-[#48C92B]" />
            Resep HPP Otomatis Terpotong
          </p>
        </div>
      )}

      {previewType === "jit" && (
        <div className="w-full space-y-1.5 text-center">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-500/30 text-amber-300 px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold">
            <BellRing className="w-3 h-3 text-amber-400" />
            <span>Stok Susu &lt; 5 Liter</span>
          </div>
          <p className="text-[9px] text-[#A3A3A3] font-semibold">
            Draft PO Siap Dikirim ke Supplier
          </p>
        </div>
      )}

      {previewType === "pnl" && (
        <div className="w-full space-y-1 text-center">
          <div className="flex items-center justify-around">
            <div className="text-center">
              <span className="block text-[9px] text-[#A3A3A3]">Omzet</span>
              <span className="text-[10px] font-bold text-white">4.85jt</span>
            </div>
            <div className="text-center">
              <span className="block text-[9px] text-[#A3A3A3]">HPP</span>
              <span className="text-[10px] font-bold text-red-300">
                1.45jt
              </span>
            </div>
            <div className="text-center">
              <span className="block text-[9px] text-[#48C92B]">Profit</span>
              <span className="text-[10px] font-bold text-[#48C92B]">
                3.39jt
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-1 text-[9px] text-[#48C92B] font-bold">
            <TrendingUp className="w-3 h-3" />
            <span>Laba Bersih 70% Terkunci</span>
          </div>
        </div>
      )}
    </div>
  );
};
