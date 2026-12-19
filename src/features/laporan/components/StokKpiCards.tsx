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
    <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
          Total Nilai Persediaan
        </span>
        <div className="p-2 bg-[#EFF6FF] text-[#337DBC] rounded-lg">
          <Layers className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#1E293B]">
        Rp {totalNilaiStok.toLocaleString("id-ID")}
      </div>
      <p className="text-xs text-[#84C163] font-semibold mt-1 flex items-center gap-1">
        <CheckCircle2 className="w-3.5 h-3.5" /> Terdaftar dari{" "}
        {totalBarang} item bahan baku & kemasan
      </p>
    </Card>

    {/* Perlu Reorder Point */}
    <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
          Perlu Re-Order (ROP)
        </span>
        <div className="p-2 bg-[#FFF7ED] text-[#EA580C] rounded-lg">
          <ShoppingCart className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#EA580C]">
        {barangPerluReorder}{" "}
        <span className="text-sm font-normal text-[#64748B]">Item</span>
      </div>
      <p className="text-xs text-[#EA580C] font-semibold mt-1 flex items-center gap-1">
        <Clock className="w-3.5 h-3.5" /> Stok menyentuh/di bawah batas
        minimum ROP
      </p>
    </Card>

    {/* Stok Kritis & Menipis */}
    <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
          Stok Kritis & Menipis
        </span>
        <div className="p-2 bg-[#FFF5F5] text-[#DC2626] rounded-lg">
          <AlertTriangle className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#DC2626]">
        {stokKritisCount}{" "}
        <span className="text-sm font-normal text-[#64748B]">Item</span>
      </div>
      <p className="text-xs text-[#DC2626] font-semibold mt-1 flex items-center gap-1">
        <TrendingDown className="w-3.5 h-3.5" /> Segera lakukan restok agar
        penjualan tidak terhambat
      </p>
    </Card>

    {/* Total Item Terdaftar */}
    <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
          Total Jenis Barang
        </span>
        <div className="p-2 bg-[#E8F5E9] text-[#2E7D32] rounded-lg">
          <PackageCheck className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#1E293B]">
        {totalBarang}{" "}
        <span className="text-sm font-normal text-[#64748B]">SKU</span>
      </div>
      <p className="text-xs text-[#64748B] font-medium mt-1">
        Tersimpan di Master Persediaan TERATUR
      </p>
    </Card>
  </div>
);
