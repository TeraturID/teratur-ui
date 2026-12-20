import React from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { ShiftLog, Staff } from "@/features/karyawan/types";

interface SummaryStatsProps {
  staffs: Staff[];
  activeShift: ShiftLog | null;
  shiftLogs: ShiftLog[];
  onOpenPayroll: () => void;
}

export const SummaryStats: React.FC<SummaryStatsProps> = ({
  staffs,
  activeShift,
  shiftLogs,
  onOpenPayroll,
}) => {
  const activeStaffCount = staffs.filter((s) => s.isActive).length;
  const fullTimeCount = staffs.filter((s) => s.status === "Full-Time").length;
  const partTimeCount = staffs.filter((s) => s.status === "Part-Time").length;

  const closedShifts = shiftLogs.filter(
    (log) => log.status !== "Sedang Berjalan",
  );
  const balancedCount = closedShifts.filter(
    (log) => log.status === "Selesai & Seimbang",
  ).length;
  const totalVariance = closedShifts.reduce(
    (acc, log) => acc + Math.abs(log.difference ?? 0),
    0,
  );
  const accuracyPct =
    closedShifts.length > 0
      ? Math.round((balancedCount / closedShifts.length) * 100)
      : null;

  const estimatedPayroll = staffs.reduce(
    (acc, s) => acc + s.baseSalary + s.allowance,
    0,
  );

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <div className="bg-white p-4 rounded-2xl border border-[#E2E2E2]/70 shadow-xs flex flex-col justify-between">
        <span className="text-[10px] sm:text-[11px] font-bold text-[#525252] uppercase tracking-wider">
          Total Staf Aktif
        </span>
        <div className="mt-2">
          <h3 className="text-xl sm:text-2xl font-black text-[#0A0A0A]">
            {activeStaffCount}{" "}
            <span className="text-xs font-semibold text-[#525252]">Orang</span>
          </h3>
          <p className="text-[11px] text-[#525252] mt-0.5">
            {fullTimeCount} Full-Time • {partTimeCount} Part-Time
          </p>
        </div>
        <div className="mt-3 pt-2 border-t border-[#E2E2E2] flex items-center justify-between text-[10px] text-[#1D7F0E] font-bold">
          <span>{staffs.length} Total Tercatat</span>
          <CheckCircle2 className="w-3 h-3" />
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-[#E2E2E2]/70 shadow-xs flex flex-col justify-between">
        <span className="text-[10px] sm:text-[11px] font-bold text-[#525252] uppercase tracking-wider">
          Shift Aktif Saat Ini
        </span>
        <div className="mt-2">
          <h3 className="text-lg sm:text-xl font-black text-[#0066FF] truncate">
            {activeShift ? activeShift.shiftName : "Tidak Ada Shift"}
          </h3>
          <p className="text-[11px] text-[#525252] mt-0.5 truncate">
            {activeShift ? (
              <>
                PJ Kasir: <strong>{activeShift.cashierName}</strong>
              </>
            ) : (
              "Belum ada shift kasir dibuka"
            )}
          </p>
        </div>
        <div className="mt-3 pt-2 border-t border-[#E2E2E2] flex items-center justify-between text-[10px] text-[#525252] font-semibold">
          <span>
            {activeShift
              ? `Dibuka ${activeShift.openedTime} WIB`
              : "Buka shift di tab Shift"}
          </span>
          <Clock className="w-3 h-3" />
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-[#E2E2E2]/70 shadow-xs flex flex-col justify-between">
        <span className="text-[10px] sm:text-[11px] font-bold text-[#525252] uppercase tracking-wider">
          Akurasi Kas Laci Kasir
        </span>
        <div className="mt-2">
          <h3 className="text-xl sm:text-2xl font-black text-[#1D7F0E]">
            {accuracyPct === null ? "-" : `${accuracyPct}% Seimbang`}
          </h3>
          <p className="text-[11px] text-[#525252] mt-0.5">
            {accuracyPct === null
              ? "Belum ada shift selesai"
              : `Total selisih: ${formatRupiah(totalVariance)}`}
          </p>
        </div>
        <div className="mt-3 pt-2 border-t border-[#E2E2E2] flex items-center justify-between text-[10px] text-[#525252] font-semibold">
          <span>{closedShifts.length} Shift Selesai</span>
          <CheckCircle2 className="w-3 h-3 text-[#1D7F0E]" />
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-[#E2E2E2]/70 shadow-xs flex flex-col justify-between">
        <span className="text-[10px] sm:text-[11px] font-bold text-[#525252] uppercase tracking-wider">
          Estimasi Payroll Staf
        </span>
        <div className="mt-2">
          <h3 className="text-lg sm:text-xl font-black text-[#0A0A0A]">
            {formatRupiah(estimatedPayroll)}
          </h3>
          <p className="text-[11px] text-[#525252] mt-0.5">
            Gaji Pokok + Tunjangan Staf
          </p>
        </div>
        <div className="mt-3 pt-2 border-t border-[#E2E2E2] flex items-center justify-between text-[10px] text-[#525252]">
          <span>Berdasarkan data staf</span>
          <button
            onClick={onOpenPayroll}
            className="text-[#0066FF] font-bold hover:underline cursor-pointer"
          >
            Rincian &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
