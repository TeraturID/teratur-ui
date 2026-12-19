import React from "react";
import { CheckCircle2 } from "lucide-react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { Staff } from "@/features/karyawan/types";

interface SummaryStatsProps {
  staffs: Staff[];
  onOpenPayroll: () => void;
}

export const SummaryStats: React.FC<SummaryStatsProps> = ({
  staffs,
  onOpenPayroll,
}) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
    <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between">
      <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
        Total Staf Aktif
      </span>
      <div className="mt-2">
        <h3 className="text-xl sm:text-2xl font-black text-slate-900">
          {staffs.length}{" "}
          <span className="text-xs font-semibold text-slate-400">Orang</span>
        </h3>
        <p className="text-[11px] text-slate-500 mt-0.5">
          {staffs.filter((s) => s.status === "Full-Time").length} Full-Time •{" "}
          {staffs.filter((s) => s.status === "Part-Time").length} Part-Time
        </p>
      </div>
      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-emerald-600 font-bold">
        <span>Semua Bertugas</span>
        <CheckCircle2 className="w-3 h-3" />
      </div>
    </div>

    <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between">
      <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
        Shift Aktif Saat Ini
      </span>
      <div className="mt-2">
        <h3 className="text-lg sm:text-xl font-black text-[#337DBC] truncate">
          Shift Pagi
        </h3>
        <p className="text-[11px] text-slate-500 mt-0.5 truncate">
          PJ Kasir: <strong>Rian Pratama</strong>
        </p>
      </div>
      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
        <span>07:00 - 15:00 WIB</span>
        <span className="text-[#337DBC]">3 Staf di Outlet</span>
      </div>
    </div>

    <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between">
      <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
        Akurasi Kas Laci Kasir
      </span>
      <div className="mt-2">
        <h3 className="text-xl sm:text-2xl font-black text-emerald-600">
          100% Seimbang
        </h3>
        <p className="text-[11px] text-slate-500 mt-0.5">
          Selisih Kas: Rp 0 (Akurat)
        </p>
      </div>
      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
        <span>Anti-Fraud Terjaga</span>
        <CheckCircle2 className="w-3 h-3" />
      </div>
    </div>

    <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between">
      <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
        Estimasi Payroll Bulan Ini
      </span>
      <div className="mt-2">
        <h3 className="text-lg sm:text-xl font-black text-slate-900">
          {formatRupiah(
            staffs.reduce((acc, s) => acc + s.baseSalary + s.allowance, 0),
          )}
        </h3>
        <p className="text-[11px] text-slate-500 mt-0.5">
          Gaji Pokok + Tunjangan Staf
        </p>
      </div>
      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
        <span>Jatuh Tempo: 28 Agu</span>
        <button
          onClick={onOpenPayroll}
          className="text-[#337DBC] font-bold hover:underline cursor-pointer"
        >
          Rincian &rarr;
        </button>
      </div>
    </div>
  </div>
);
