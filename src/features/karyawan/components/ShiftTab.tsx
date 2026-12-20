import React from "react";
import { Clock } from "lucide-react";
import { ShiftHistoryItem } from "@/features/karyawan/components/ShiftHistoryItem";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { ShiftLog } from "@/features/karyawan/types";

interface ShiftTabProps {
  activeShift: ShiftLog | null;
  shiftLogs: ShiftLog[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onOpenHandover: () => void;
}

export const ShiftTab: React.FC<ShiftTabProps> = ({
  activeShift,
  shiftLogs,
  isLoading,
  isError,
  onRetry,
  onOpenHandover,
}) => (
  <div className="space-y-5">
    <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      {activeShift ? (
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#ECFAE9] text-[#1D7F0E] rounded-lg font-bold text-xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#48C92B] animate-pulse" />
              Sedang Berjalan
            </span>
            <h3 className="text-base font-bold text-[#0A0A0A]">
              {activeShift.shiftName}
            </h3>
          </div>
          <p className="text-xs text-[#525252] mt-1">
            Penanggung Jawab Kasir: <strong>{activeShift.cashierName}</strong> •
            Dibuka pukul <strong>{activeShift.openedTime} WIB</strong>
          </p>
          <p className="text-xs text-[#525252] mt-1">
            Modal Awal: <strong>{formatRupiah(activeShift.startingCash)}</strong>{" "}
            • Estimasi Kas Laci:{" "}
            <strong>{formatRupiah(activeShift.expectedCash ?? 0)}</strong>
          </p>
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F6F6F6] text-[#525252] rounded-lg font-bold text-xs">
              Tidak Ada Shift Aktif
            </span>
          </div>
          <p className="text-xs text-[#525252] mt-1">
            Belum ada shift kasir yang dibuka di outlet ini.
          </p>
        </div>
      )}

      <button
        onClick={onOpenHandover}
        className="px-4 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer shrink-0"
      >
        <Clock className="w-3.5 h-3.5" />
        {activeShift ? "Input Tutup & Serah Terima Shift" : "Buka Shift Kasir"}
      </button>
    </div>

    <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-[#E2E2E2] flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#525252]">
          Riwayat Serah Terima Shift & Akuntabilitas Kasir
        </h3>
        <span className="text-xs text-[#525252] font-semibold">
          Terhubung ke Penjualan POS
        </span>
      </div>

      {isError ? (
        <div className="p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-rose-700">
            Gagal memuat riwayat shift.
          </p>
          <button
            onClick={onRetry}
            className="px-3 py-1.5 rounded-lg bg-[#0066FF] text-white text-xs font-bold cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : isLoading ? (
        <div className="p-6 text-center text-sm text-[#525252]">
          Memuat riwayat shift...
        </div>
      ) : shiftLogs.length === 0 ? (
        <div className="p-6 text-center text-sm text-[#525252]">
          Belum ada riwayat shift kasir.
        </div>
      ) : (
        <div className="divide-y divide-[#E2E2E2]">
          {shiftLogs.map((log) => (
            <ShiftHistoryItem key={log.id} log={log} />
          ))}
        </div>
      )}
    </div>
  </div>
);
