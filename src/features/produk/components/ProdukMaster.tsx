import React, { useState } from "react";
import { List, Calculator, Package } from "lucide-react";
import { ProdukForm } from "@/features/produk/components/ProdukForm";
import { DaftarProdukTable } from "@/features/produk/components/DaftarProdukTable";

export const ProdukMaster: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"daftar" | "kalkulasi">("daftar");

  return (
    <div className="space-y-6">
      {/* Top Header & Tab Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#48C92B]/10 to-[#0066FF]/10 p-5 rounded-2xl border border-[#E2E2E2]">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#0A0A0A] flex items-center gap-2">
            <Package className="w-6 h-6 text-[#1D7F0E]" />
            Master Produk & Resep HPP
          </h1>
          <p className="text-sm text-[#525252]">
            Kelola katalog menu, kalkulasi HPP otomatis, dan margin laba setiap resep minuman/makanan.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/80 p-1.5 rounded-xl border border-[#E2E2E2] shadow-xs">
          <button
            onClick={() => setActiveTab("daftar")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-[color,background-color,box-shadow,translate,scale] duration-200 active:scale-95 ${
              activeTab === "daftar"
                ? "bg-[#0066FF] text-white shadow-xs"
                : "text-[#525252] hover:text-[#0A0A0A] hover:bg-[#F6F6F6]"
            }`}
          >
            <List className="w-4 h-4" />
            Daftar Menu Tersimpan
          </button>
          <button
            onClick={() => setActiveTab("kalkulasi")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-[color,background-color,box-shadow,translate,scale] duration-200 active:scale-95 ${
              activeTab === "kalkulasi"
                ? "bg-[#0066FF] text-white shadow-xs"
                : "text-[#525252] hover:text-[#0A0A0A] hover:bg-[#F6F6F6]"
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
              className="text-xs font-bold text-[#0066FF] hover:underline flex items-center gap-1 cursor-pointer"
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
