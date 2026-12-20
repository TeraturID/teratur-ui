import React from "react";
import { Card } from "antd";
import {
  PackageCheck,
  AlertTriangle,
  TrendingDown,
  Layers,
  ShoppingCart,
  CheckCircle2,
  Clock,
} from "lucide-react";

interface StokKpiCardsProps {
  totalNilaiStok: number;
  totalBarang: number;
  barangPerluReorder: number;
  stokKritisCount: number;
}

export const StokKpiCards: React.FC<StokKpiCardsProps> = ({
  totalNilaiStok,
  totalBarang,
  barangPerluReorder,
  stokKritisCount,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {/* Total Nilai Stok */}
    <Card className="rounded-2xl border-[#E2E2E2] shadow-sm hover:border-[#0066FF]/25">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#525252] uppercase tracking-wider">
          Total Nilai Persediaan
        </span>
        <div className="p-2 bg-[#EBF3FF] text-[#0066FF] rounded-lg">
          <Layers className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#0A0A0A]">
        Rp {totalNilaiStok.toLocaleString("id-ID")}
      </div>
      <p className="text-xs text-[#1D7F0E] font-semibold mt-1 flex items-center gap-1">
        <CheckCircle2 className="w-3.5 h-3.5" /> Terdaftar dari{" "}
        {totalBarang} item bahan baku & kemasan
      </p>
    </Card>

    {/* Perlu Reorder Point */}
    <Card className="rounded-2xl border-[#E2E2E2] shadow-sm hover:border-[#0066FF]/25">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#525252] uppercase tracking-wider">
          Perlu Re-Order (ROP)
        </span>
        <div className="p-2 bg-[#FFF7ED] text-[#EA580C] rounded-lg">
          <ShoppingCart className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#EA580C]">
        {barangPerluReorder}{" "}
        <span className="text-sm font-normal text-[#525252]">Item</span>
      </div>
      <p className="text-xs text-[#EA580C] font-semibold mt-1 flex items-center gap-1">
        <Clock className="w-3.5 h-3.5" /> Stok menyentuh/di bawah batas
        minimum ROP
      </p>
    </Card>

    {/* Stok Kritis & Menipis */}
    <Card className="rounded-2xl border-[#E2E2E2] shadow-sm hover:border-[#0066FF]/25">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#525252] uppercase tracking-wider">
          Stok Kritis & Menipis
        </span>
        <div className="p-2 bg-[#FFF5F5] text-[#DC2626] rounded-lg">
          <AlertTriangle className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#DC2626]">
        {stokKritisCount}{" "}
        <span className="text-sm font-normal text-[#525252]">Item</span>
      </div>
      <p className="text-xs text-[#DC2626] font-semibold mt-1 flex items-center gap-1">
        <TrendingDown className="w-3.5 h-3.5" /> Segera lakukan restok agar
        penjualan tidak terhambat
      </p>
    </Card>

    {/* Total Item Terdaftar */}
    <Card className="rounded-2xl border-[#E2E2E2] shadow-sm hover:border-[#0066FF]/25">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#525252] uppercase tracking-wider">
          Total Jenis Barang
        </span>
        <div className="p-2 bg-[#ECFAE9] text-[#1D7F0E] rounded-lg">
          <PackageCheck className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#0A0A0A]">
        {totalBarang}{" "}
        <span className="text-sm font-normal text-[#525252]">SKU</span>
      </div>
      <p className="text-xs text-[#525252] font-medium mt-1">
        Tersimpan di Master Persediaan TERATUR
      </p>
    </Card>
  </div>
);
