import React, { useState } from "react";
import { List, Calculator, Package } from "lucide-react";
import { ProdukForm } from "@/features/produk/components/ProdukForm";
import { DaftarProdukTable } from "@/features/produk/components/DaftarProdukTable";

export const ProdukMaster: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"daftar" | "kalkulasi">("daftar");

  return (
    <div className="space-y-6">
      {/* Top Header & Tab Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#84C163]/10 to-[#337DBC]/10 p-5 rounded-2xl border border-[#E9EDF3]">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] flex items-center gap-2">
            <Package className="w-6 h-6 text-[#84C163]" />
            Master Produk & Resep HPP
          </h1>
          <p className="text-sm text-[#64748B]">
            Kelola katalog menu, kalkulasi HPP otomatis, dan margin laba setiap resep minuman/makanan.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/80 p-1.5 rounded-xl border border-slate-200 shadow-xs">
          <button
            onClick={() => setActiveTab("daftar")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-[color,background-color,box-shadow,translate,scale] duration-200 active:scale-95 ${
              activeTab === "daftar"
                ? "bg-[#84C163] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <List className="w-4 h-4" />
            Daftar Menu Tersimpan
          </button>
          <button
            onClick={() => setActiveTab("kalkulasi")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-[color,background-color,box-shadow,translate,scale] duration-200 active:scale-95 ${
              activeTab === "kalkulasi"
                ? "bg-[#337DBC] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Calculator className="w-4 h-4" />
            Kalkulator & Form Resep
          </button>
        </div>
      </div>

      {/* Tab Contents */}
      {activeTab === "daftar" ? (
        <DaftarProdukTable onSwitchToCreate={() => setActiveTab("kalkulasi")} />
      ) : (
        <div>
          <div className="mb-4">
            <button
              onClick={() => setActiveTab("daftar")}
              className="text-xs font-bold text-[#337DBC] hover:underline flex items-center gap-1 cursor-pointer"
            >
              ← Kembali ke Daftar Menu
            </button>
          </div>
          <ProdukForm />
        </div>
      )}
    </div>
  );
};
