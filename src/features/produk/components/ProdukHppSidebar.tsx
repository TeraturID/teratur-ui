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
      <div className="bg-white border border-[#E2E2E2]/80 rounded-2xl shadow-sm shadow-[#E2E2E2]/50 p-5">
        <p className="font-semibold text-base text-[#0A0A0A] mb-3">
          Kalkulasi HPP Live
        </p>
        <div className="flex justify-between items-baseline py-2 border-t border-[#E2E2E2] first:border-t-0">
          <span className="text-sm text-[#525252] font-semibold">
            HPP Menu
          </span>
          <span className="font-mono font-bold text-lg text-[#0A0A0A]">
            {rupiah(hpp)}
          </span>
        </div>
        <div className="flex justify-between items-baseline py-2 border-t border-[#E2E2E2]">
          <span className="text-sm text-[#525252] font-semibold">
            Harga Menu
          </span>
          <span className="font-mono font-bold text-base text-[#0A0A0A]">
            {rupiah(harga)}
          </span>
        </div>
        <div className="flex justify-between items-baseline py-2 border-t border-[#E2E2E2]">
          <span className="text-sm text-[#525252] font-semibold">
            Laba Kotor/Menu
          </span>
          <span className="font-mono font-bold text-base text-[#0A0A0A]">
            {rupiah(m.laba)}
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-[#E2E2E2]">
          <div className="flex justify-between items-baseline mb-2">
            <span className="text-sm text-[#525252] font-semibold">
              Margin
            </span>
            <span className="font-bold text-2xl" style={{ color: m.color }}>
              {Math.round(m.pct)}%
            </span>
          </div>
          <div className="h-2 bg-[#F6F6F6] rounded-full overflow-hidden">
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
          className="w-full mt-5 px-4 py-3 bg-[#48C92B] hover:bg-[#1D7F0E] text-[#0A0A0A] hover:text-white rounded-xl font-bold text-sm transition shadow-md shadow-[#48C92B]/20 hover:shadow-[#48C92B]/30 cursor-pointer disabled:opacity-50"
        >
          {isCreating ? "Menyimpan ke Sistem..." : "Simpan Menu dan Ajukan Approval Resep"}
        </button>
      </div>

      <div className="bg-gradient-to-br from-[#ECFAE9] to-[#EBF3FF] border border-[#E2E2E2]/80 rounded-2xl p-4">
        <b className="block text-sm text-[#525252] mb-1">💡 Tips HPP</b>
        <p className="text-sm leading-relaxed text-[#525252]">
          Margin di atas 40% umumnya sehat untuk kategori Coffee Shop.
          Bandingkan dengan menu lain sebelum mengajukan approval resep.
        </p>
      </div>
    </div>
  );
};
