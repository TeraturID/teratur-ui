import React from "react";
import { Card } from "antd";
import {
  TrendingUp,
  ArrowUpRight,
  DollarSign,
  ShoppingBag,
  CheckCircle2,
  CreditCard,
} from "lucide-react";

interface TransaksiKpiCardsProps {
  totalOmset: number;
  totalTransaksi: number;
  rataRataOmset: number;
  totalDiskon: number;
  lunasCount: number;
}

export const TransaksiKpiCards: React.FC<TransaksiKpiCardsProps> = ({
  totalOmset,
  totalTransaksi,
  rataRataOmset,
  totalDiskon,
  lunasCount,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {/* Total Omset Penjualan */}
    <Card className="rounded-2xl border-[#E2E2E2] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#525252] uppercase tracking-wider">
          Total Omset Penjualan
        </span>
        <div className="p-2 bg-[#ECFAE9] text-[#1D7F0E] rounded-lg">
          <DollarSign className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#0A0A0A]">
        Rp {totalOmset.toLocaleString("id-ID")}
      </div>
      <p className="text-xs text-[#525252] font-medium mt-1 flex items-center gap-1">
        <ArrowUpRight className="w-3.5 h-3.5" /> Akumulasi total bayar dari
        transaksi terfilter
      </p>
    </Card>

    {/* Jumlah Transaksi Sukses */}
    <Card className="rounded-2xl border-[#E2E2E2] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#525252] uppercase tracking-wider">
          Total Transaksi
        </span>
        <div className="p-2 bg-[#EBF3FF] text-[#0066FF] rounded-lg">
          <ShoppingBag className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#0066FF]">
        {totalTransaksi}{" "}
        <span className="text-sm font-normal text-[#525252]">Struk</span>
      </div>
      <p className="text-xs text-[#1D7F0E] font-semibold mt-1 flex items-center gap-1">
        <CheckCircle2 className="w-3.5 h-3.5" /> {lunasCount} dari{" "}
        {totalTransaksi} berstatus Lunas
      </p>
    </Card>

    {/* Rata-Rata Nilai Struk (AOV) */}
    <Card className="rounded-2xl border-[#E2E2E2] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#525252] uppercase tracking-wider">
          Rata-Rata per Struk
        </span>
        <div className="p-2 bg-[#FFF7ED] text-[#EA580C] rounded-lg">
          <TrendingUp className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#0A0A0A]">
        Rp {rataRataOmset.toLocaleString("id-ID")}
      </div>
      <p className="text-xs text-[#525252] font-medium mt-1">
        Nilai rata-rata pembelian per konsumen
      </p>
    </Card>

    {/* Total Diskon Diberikan */}
    <Card className="rounded-2xl border-[#E2E2E2] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#525252] uppercase tracking-wider">
          Total Diskon / Promo
        </span>
        <div className="p-2 bg-[#FFF5F5] text-[#DC2626] rounded-lg">
          <CreditCard className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-black text-[#DC2626]">
        Rp {totalDiskon.toLocaleString("id-ID")}
      </div>
      <p className="text-xs text-[#525252] font-medium mt-1">
        Potongan harga & voucher promo yang terpakai
      </p>
    </Card>
  </div>
);
