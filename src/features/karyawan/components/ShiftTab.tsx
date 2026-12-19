import React from "react";
import { Clock, Receipt } from "lucide-react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { ShiftLog } from "@/features/karyawan/types";

interface ShiftTabProps {
  shiftLogs: ShiftLog[];
  onOpenHandover: () => void;
}

export const ShiftTab: React.FC<ShiftTabProps> = ({
  shiftLogs,
  onOpenHandover,
}) => (
  <div className="space-y-5">
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg font-bold text-xs flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />{" "}
            Sedang Berjalan
          </span>
          <h3 className="text-base font-bold text-slate-900">
            Shift Pagi (07:00 - 15:00 WIB)
          </h3>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Penanggung Jawab Kasir: <strong>Rian Pratama</strong> • Modal Awal Kas
          Laci: <strong>Rp 500.000</strong>
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenHandover}
          className="px-4 py-2 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
        >
          <Clock className="w-3.5 h-3.5" /> Input Tutup & Serah Terima Shift
        </button>
      </div>
    </div>

    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
          Riwayat Serah Terima Shift & Akuntabilitas Kasir
        </h3>
        <span className="text-xs text-slate-500 font-semibold">
          Otomatis Terhubung POS
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {shiftLogs.map((log) => (
          <div
            key={log.id}
            className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors space-y-2"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#337DBC] flex items-center justify-center font-bold text-xs">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {log.shiftName} • {log.date}
                  </h4>
                  <span className="text-xs text-slate-500">
                    PJ Kasir: <strong>{log.cashierName}</strong>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    log.status === "Selesai & Seimbang"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : log.status === "Sedang Berjalan"
                        ? "bg-blue-50 text-[#337DBC] border border-blue-200"
                        : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {log.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 text-[10px] block">
                  Modal Kas Awal
                </span>
                <span className="font-bold text-slate-900">
                  {formatRupiah(log.startingCash)}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 text-[10px] block">
                  Penjualan Tunai
                </span>
                <span className="font-bold text-emerald-600">
                  {formatRupiah(log.cashSales)}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 text-[10px] block">
                  Penjualan QRIS
                </span>
                <span className="font-bold text-[#337DBC]">
                  {formatRupiah(log.qrisSales)}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 text-[10px] block">
                  Kas Fisik Laci
                </span>
                <span className="font-bold text-slate-900">
                  {formatRupiah(log.actualPhysicalCash)}
                </span>
              </div>
            </div>

            {log.notes && (
              <p className="text-xs text-slate-500 italic bg-amber-50/50 p-2 rounded-lg border border-amber-100/60">
                "{log.notes}"
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);
