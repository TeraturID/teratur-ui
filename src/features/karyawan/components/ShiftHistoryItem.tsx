import React from "react";
import { Receipt } from "lucide-react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { ShiftLog } from "@/features/karyawan/types";

interface ShiftHistoryItemProps {
  log: ShiftLog;
}

const statusClass: Record<ShiftLog["status"], string> = {
  "Selesai & Seimbang":
    "bg-[#ECFAE9] text-[#1D7F0E] border border-[#48C92B]/30",
  "Sedang Berjalan": "bg-[#EBF3FF] text-[#0066FF] border border-[#0066FF]/20",
  "Selisih Kas": "bg-rose-50 text-rose-700 border border-rose-200",
};

export const ShiftHistoryItem: React.FC<ShiftHistoryItemProps> = ({ log }) => (
  <div
    key={log.id}
    className="p-4 sm:p-5 hover:bg-[#F6F6F6]/70 transition-colors space-y-2"
  >
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[#EBF3FF] text-[#0066FF] flex items-center justify-center font-bold text-xs">
          <Receipt className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#0A0A0A]">
            {log.shiftName} • {log.date}
          </h4>
          <span className="text-xs text-[#525252]">
            PJ Kasir: <strong>{log.cashierName}</strong> •{" "}
            {log.openedTime}
            {log.closedTime !== "-" ? ` - ${log.closedTime}` : ""} WIB
          </span>
        </div>
      </div>
      <span
        className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusClass[log.status]}`}
      >
        {log.status}
      </span>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 text-xs">
      <div className="p-2.5 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2]">
        <span className="text-[#525252] text-[10px] block">
          Modal Kas Awal
        </span>
        <span className="font-bold text-[#0A0A0A]">
          {formatRupiah(log.startingCash)}
        </span>
      </div>
      <div className="p-2.5 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2]">
        <span className="text-[#525252] text-[10px] block">
          Penjualan Tunai
        </span>
        <span className="font-bold text-[#1D7F0E]">
          {formatRupiah(log.cashSales)}
        </span>
      </div>
      <div className="p-2.5 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2]">
        <span className="text-[#525252] text-[10px] block">
          Penjualan QRIS
        </span>
        <span className="font-bold text-[#0066FF]">
          {formatRupiah(log.qrisSales)}
        </span>
      </div>
      <div className="p-2.5 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2]">
        <span className="text-[#525252] text-[10px] block">
          Kas Fisik Laci
        </span>
        <span className="font-bold text-[#0A0A0A]">
          {log.actualPhysicalCash === null
            ? "-"
            : formatRupiah(log.actualPhysicalCash)}
        </span>
      </div>
      <div className="p-2.5 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2]">
        <span className="text-[#525252] text-[10px] block">
          Selisih
        </span>
        <span
          className={`font-bold ${
            log.difference && log.difference !== 0
              ? "text-rose-700"
              : "text-[#0A0A0A]"
          }`}
        >
          {log.difference === null
            ? "-"
            : formatRupiah(log.difference)}
        </span>
      </div>
    </div>

    {log.notes !== "-" && (
      <p className="text-xs text-[#525252] italic bg-amber-50/50 p-2 rounded-lg border border-amber-100/60">
        "{log.notes}"
      </p>
    )}
  </div>

);
