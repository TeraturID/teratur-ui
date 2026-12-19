import React from "react";
import { Coffee, Package, TrendingUp } from "lucide-react";

interface ProdukSummaryCardsProps {
  totalMenu: number;
  avgMargin: number;
}

export const ProdukSummaryCards: React.FC<ProdukSummaryCardsProps> = ({
  totalMenu,
  avgMargin,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Menu Tersimpan</div>
          <div className="text-2xl font-black text-slate-800 mt-1">{totalMenu} Produk</div>
          <div className="text-xs text-[#84C163] font-semibold mt-1">Siap dijual di POS Kasir</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#84C163]/10 text-[#84C163] flex items-center justify-center font-bold">
          <Package className="w-6 h-6" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rata-Rata Margin Laba</div>
          <div className="text-2xl font-black text-[#337DBC] mt-1">{avgMargin}%</div>
          <div className="text-xs text-slate-500 font-medium mt-1">Target bisnis &gt; 60%</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#337DBC]/10 text-[#337DBC] flex items-center justify-center font-bold">
          <TrendingUp className="w-6 h-6" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Katalog Teraktif</div>
          <div className="text-2xl font-black text-slate-800 mt-1">Coffee & Pastry</div>
          <div className="text-xs text-slate-500 font-medium mt-1">Kategori utama outlet</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
          <Coffee className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};
