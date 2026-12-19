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
    <div className="sm:col-span-5 h-20 sm:h-28 rounded-xl bg-black/60 border border-white/10 flex flex-col items-center justify-center gap-2 p-2.5 overflow-hidden">
      {previewType === "pos" && (
        <div className="w-full space-y-1.5">
          <div className="flex items-center justify-between text-[10px] sm:text-xs text-neutral-300 bg-white/5 px-2 py-1 rounded">
            <span className="flex items-center gap-1 font-semibold">
              <ShoppingBag className="w-3 h-3 text-[#84C163]" />
              1x Latte + Croissant
            </span>
            <span className="font-mono text-emerald-400 font-bold">
              Rp 53.000
            </span>
          </div>
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-neutral-400 px-1">
            <span>Status: Menunggu Bayar</span>
            <span className="text-emerald-400 font-bold bg-emerald-500/20 px-1.5 py-0.5 rounded">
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
            <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30">
              Susu -150ml
            </span>
          </div>
          <p className="text-[9px] sm:text-[10px] text-emerald-400 font-mono font-medium mt-1">
            <Scale className="w-3 h-3 inline mr-1 text-[#84C163]" />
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
          <p className="text-[9px] text-neutral-300 font-semibold">
            Draft PO Siap Dikirim ke Supplier
          </p>
        </div>
      )}

      {previewType === "pnl" && (
        <div className="w-full space-y-1 text-center">
          <div className="flex items-center justify-around">
            <div className="text-center">
              <span className="block text-[9px] text-neutral-400">Omzet</span>
              <span className="text-[10px] font-bold text-white">4.85jt</span>
            </div>
            <div className="text-center">
              <span className="block text-[9px] text-neutral-400">HPP</span>
              <span className="text-[10px] font-bold text-red-300">
                1.45jt
              </span>
            </div>
            <div className="text-center">
              <span className="block text-[9px] text-emerald-400">Profit</span>
              <span className="text-[10px] font-bold text-emerald-300">
                3.39jt
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-1 text-[9px] text-emerald-400 font-bold">
            <TrendingUp className="w-3 h-3" />
            <span>Laba Bersih 70% Terkunci</span>
          </div>
        </div>
      )}
    </div>
  );
};
