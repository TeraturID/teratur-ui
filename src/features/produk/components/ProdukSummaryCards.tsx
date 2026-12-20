import React from "react";
import { Coffee, Package, TrendingUp } from "lucide-react";

interface ProdukSummaryCardsProps {
  totalMenu: number;
  activeCount: number;
  categoryCount: number;
  topCategory: string;
}

export const ProdukSummaryCards: React.FC<ProdukSummaryCardsProps> = ({
  totalMenu,
  activeCount,
  categoryCount,
  topCategory,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[#525252] uppercase tracking-wider">Total Menu Tersimpan</div>
          <div className="text-2xl font-black text-[#0A0A0A] mt-1">{totalMenu} Produk</div>
          <div className="text-xs text-[#1D7F0E] font-semibold mt-1">Terdaftar di katalog produk</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#48C92B]/10 text-[#1D7F0E] flex items-center justify-center font-bold">
          <Package className="w-6 h-6" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[#525252] uppercase tracking-wider">Menu Aktif</div>
          <div className="text-2xl font-black text-[#0066FF] mt-1">{activeCount} Produk</div>
          <div className="text-xs text-[#525252] font-medium mt-1">Berstatus aktif di katalog</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center font-bold">
          <TrendingUp className="w-6 h-6" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[#525252] uppercase tracking-wider">Kategori Produk</div>
          <div className="text-2xl font-black text-[#0A0A0A] mt-1">{categoryCount} Kategori</div>
          <div className="text-xs text-[#525252] font-medium mt-1">Terbanyak: {topCategory}</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
          <Coffee className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};
