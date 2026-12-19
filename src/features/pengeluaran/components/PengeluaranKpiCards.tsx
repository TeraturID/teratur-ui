import React from "react";
import {
  AlertCircle,
  Calendar,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { rupiah, yesterday } from "@/features/pengeluaran/data/constants";
import type { PengeluaranItem } from "@/features/pengeluaran/types";

interface PengeluaranKpiCardsProps {
  data: PengeluaranItem[];
  totalHariIni: number;
  totalKemarin: number;
  totalBelumBayar: number;
  trxHariIni: number;
}

export const PengeluaranKpiCards: React.FC<PengeluaranKpiCardsProps> = ({
  data,
  totalHariIni,
  totalKemarin,
  totalBelumBayar,
  trxHariIni,
}) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] sm:text-xs text-[#64748B] font-bold uppercase tracking-wide">
            Hari Ini
          </p>
          <div className="p-1.5 bg-[#FEE2E2] rounded-lg">
            <Calendar className="w-3.5 h-3.5 text-[#DC2626]" />
          </div>
        </div>
        <p className="text-sm sm:text-lg font-black text-[#1E293B] leading-tight">
          {rupiah(totalHariIni)}
        </p>
        <p className="text-[10px] text-[#64748B]">
          {trxHariIni} transaksi tercatat
        </p>
      </div>

      <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] sm:text-xs text-[#64748B] font-bold uppercase tracking-wide">
            Kemarin
          </p>
          <div className="p-1.5 bg-[#E0F2FE] rounded-lg">
            <TrendingDown className="w-3.5 h-3.5 text-[#0369A1]" />
          </div>
        </div>
        <p className="text-sm sm:text-lg font-black text-[#1E293B] leading-tight">
          {rupiah(totalKemarin)}
        </p>
        <p className="text-[10px] text-[#64748B]">
          {data.filter((d) => d.tanggal === yesterday).length} transaksi
        </p>
      </div>

      <div className="bg-white p-4 rounded-xl border border-[#FCA5A5] shadow-sm flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] sm:text-xs text-[#64748B] font-bold uppercase tracking-wide">
            Belum Bayar
          </p>
          <div className="p-1.5 bg-[#FEF3C7] rounded-lg">
            <AlertCircle className="w-3.5 h-3.5 text-[#D97706]" />
          </div>
        </div>
        <p className="text-sm sm:text-lg font-black text-[#DC2626] leading-tight">
          {rupiah(totalBelumBayar)}
        </p>
        <p className="text-[10px] text-[#D97706] font-medium">
          {data.filter((d) => d.statusBayar === "Belum Bayar").length} item
          perlu dibayar
        </p>
      </div>

      <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] sm:text-xs text-[#64748B] font-bold uppercase tracking-wide">
            Total Semua
          </p>
          <div className="p-1.5 bg-[#E8F5E9] rounded-lg">
            <Wallet className="w-3.5 h-3.5 text-[#2E7D32]" />
          </div>
        </div>
        <p className="text-sm sm:text-lg font-black text-[#1E293B] leading-tight">
          {rupiah(data.reduce((s, d) => s + d.totalHarga, 0))}
        </p>
        <p className="text-[10px] text-[#64748B]">
          {data.length} total transaksi
        </p>
      </div>
    </div>
  );
};
