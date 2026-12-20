import React from "react";
import { FileText } from "lucide-react";

export const InvoiceHistoryTable: React.FC = () => (
  <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
    <div className="p-5 border-b border-[#E2E2E2]">
      <h3 className="font-bold text-[#0A0A0A] text-base">
        Riwayat Faktur & Pembayaran
      </h3>
      <p className="text-xs text-[#525252]">
        Unduh bukti invoice resmi untuk keperluan pembukuan pajak.
      </p>
    </div>
    <div className="p-8 flex flex-col items-center justify-center text-center gap-2">
      <div className="w-12 h-12 rounded-2xl bg-[#F6F6F6] text-[#525252] flex items-center justify-center">
        <FileText className="w-5 h-5" />
      </div>
      <p className="text-sm font-bold text-[#0A0A0A]">
        Riwayat faktur belum tersedia
      </p>
      <p className="text-xs text-[#525252] max-w-md">
        Daftar invoice dan bukti pembayaran belum disediakan oleh server. Hubungi
        tim dukungan Teratur bila Anda membutuhkan salinan faktur.
      </p>
    </div>
  </div>
);
