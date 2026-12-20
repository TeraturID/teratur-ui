import React from "react";
import { Building2, Clock, ShieldCheck } from "lucide-react";

interface SuppliersSummaryCardsProps {
  totalSuppliers: number;
}

export const SuppliersSummaryCards: React.FC<SuppliersSummaryCardsProps> = ({
  totalSuppliers,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[#525252] uppercase tracking-wider">Mitra Supplier Aktif</div>
          <div className="text-2xl font-black text-[#0A0A0A] mt-1">{totalSuppliers} Rekanan</div>
          <div className="text-xs text-[#1D7F0E] font-semibold mt-1">100% Terverifikasi</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#EBF3FF] text-[#0066FF] flex items-center justify-center font-bold">
          <Building2 className="w-6 h-6" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[#525252] uppercase tracking-wider">Rata-Rata Lead Time</div>
          <div className="text-2xl font-black text-[#1D7F0E] mt-1">2.4 Hari</div>
          <div className="text-xs text-[#525252] font-medium mt-1">Estimasi kirim ke outlet</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#ECFAE9] text-[#1D7F0E] flex items-center justify-center font-bold">
          <Clock className="w-6 h-6" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[#525252] uppercase tracking-wider">Syarat Pembayaran</div>
          <div className="text-2xl font-black text-[#0A0A0A] mt-1">TOP 14 - 30 Hari</div>
          <div className="text-xs text-[#525252] font-medium mt-1">Arus kas operasional terjaga</div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
          <ShieldCheck className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};
