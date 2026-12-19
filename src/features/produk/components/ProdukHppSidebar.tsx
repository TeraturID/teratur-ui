import React from "react";
import type { MarginInfo } from "@/features/produk/types";

interface ProdukHppSidebarProps {
  hpp: number;
  harga: number;
  m: MarginInfo;
  rupiah: (n: number) => string;
  isCreating: boolean;
  onSave: () => void;
}

export const ProdukHppSidebar: React.FC<ProdukHppSidebarProps> = ({
  hpp,
  harga,
  m,
  rupiah,
  isCreating,
  onSave,
}) => {
  return (
    <div className="space-y-5 sticky top-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm shadow-slate-200/50 p-5">
        <p className="font-semibold text-base text-slate-800 mb-3">
          Kalkulasi HPP Live
        </p>
        <div className="flex justify-between items-baseline py-2 border-t border-slate-100 first:border-t-0">
          <span className="text-sm text-slate-500 font-semibold">
            HPP Menu
          </span>
          <span className="font-mono font-bold text-lg text-slate-800">
            {rupiah(hpp)}
          </span>
        </div>
        <div className="flex justify-between items-baseline py-2 border-t border-slate-100">
          <span className="text-sm text-slate-500 font-semibold">
            Harga Menu
          </span>
          <span className="font-mono font-bold text-base text-slate-800">
            {rupiah(harga)}
          </span>
        </div>
        <div className="flex justify-between items-baseline py-2 border-t border-slate-100">
          <span className="text-sm text-slate-500 font-semibold">
            Laba Kotor/Menu
          </span>
          <span className="font-mono font-bold text-base text-slate-800">
            {rupiah(m.laba)}
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex justify-between items-baseline mb-2">
            <span className="text-sm text-slate-500 font-semibold">
              Margin
            </span>
            <span className="font-bold text-2xl" style={{ color: m.color }}>
              {Math.round(m.pct)}%
            </span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full transition-all duration-300 rounded-full"
              style={{
                width: `${Math.max(0, Math.min(100, m.pct))}%`,
                background: m.color,
              }}
            />
          </div>
          <span
            className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg"
            style={{ background: m.tint, color: m.color }}
          >
            {m.label}
          </span>
        </div>

        <button
          type="button"
          onClick={onSave}
          disabled={isCreating}
          className="w-full mt-5 px-4 py-3 bg-[#84C163] hover:bg-[#72ad52] text-white rounded-xl font-bold text-sm transition shadow-md shadow-[#84C163]/20 hover:shadow-[#84C163]/30 cursor-pointer disabled:opacity-50"
        >
          {isCreating ? "Menyimpan ke Sistem..." : "Simpan Menu dan Ajukan Approval Resep"}
        </button>
      </div>

      <div className="bg-gradient-to-br from-[#F0F9EC] to-[#E8F4F9] border border-slate-200/80 rounded-2xl p-4">
        <b className="block text-sm text-slate-700 mb-1">💡 Tips HPP</b>
        <p className="text-sm leading-relaxed text-slate-600">
          Margin di atas 40% umumnya sehat untuk kategori Coffee Shop.
          Bandingkan dengan menu lain sebelum mengajukan approval resep.
        </p>
      </div>
    </div>
  );
};
