import React from "react";
import { toast } from "sonner";
import { FileSpreadsheet } from "lucide-react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { Staff } from "@/features/karyawan/types";

interface PayrollTabProps {
  staffs: Staff[];
  onSelectSlip: (staff: Staff) => void;
}

export const PayrollTab: React.FC<PayrollTabProps> = ({
  staffs,
  onSelectSlip,
}) => (
  <div className="space-y-4">
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row justify-between sm:items-center gap-3">
      <div>
        <h3 className="text-base font-bold text-slate-900">
          Rekap Payroll & Insentif Staf
        </h3>
        <p className="text-xs text-slate-500">
          Perhitungan gaji pokok, tunjangan kehadiran, dan bonus insentif
          penjualan menu.
        </p>
      </div>

      <button
        onClick={() =>
          toast.success("Laporan rekap payroll berhasil diekspor ke Excel!")
        }
        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
      >
        <FileSpreadsheet className="w-3.5 h-3.5" /> Export Rekap Payroll
      </button>
    </div>

    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] sm:text-[11px] font-bold border-b border-slate-200/70 tracking-wider">
            <tr>
              <th className="p-4">Staf</th>
              <th className="p-4">Gaji Pokok</th>
              <th className="p-4">Tunjangan</th>
              <th className="p-4">Bonus Insentif</th>
              <th className="p-4">Total Diterima</th>
              <th className="p-4 text-center">Slip Gaji</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {staffs.map((stf) => {
              const bonus = Math.round(stf.totalSalesHandled * 0.015);
              const totalGaji = stf.baseSalary + stf.allowance + bonus;
              return (
                <tr
                  key={stf.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="p-4">
                    <div className="font-bold text-slate-900">{stf.name}</div>
                    <div className="text-[11px] text-slate-400">
                      {stf.role} • {stf.status}
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-slate-800">
                    {formatRupiah(stf.baseSalary)}
                  </td>
                  <td className="p-4 text-slate-600">
                    {formatRupiah(stf.allowance)}
                  </td>
                  <td className="p-4 font-bold text-emerald-600">
                    +{formatRupiah(bonus)}
                  </td>
                  <td className="p-4 font-black text-[#337DBC] text-sm">
                    {formatRupiah(totalGaji)}
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => onSelectSlip(stf)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-[#337DBC] hover:text-white rounded-lg text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                    >
                      Cetak Slip
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
