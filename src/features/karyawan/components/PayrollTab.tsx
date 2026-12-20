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
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col sm:flex-row justify-between sm:items-center gap-3">
      <div>
        <h3 className="text-base font-bold text-[#0A0A0A]">
          Rekap Payroll & Insentif Staf
        </h3>
        <p className="text-xs text-[#525252]">
          Perhitungan gaji pokok, tunjangan kehadiran, dan bonus insentif
          penjualan menu.
        </p>
      </div>

      <button
        onClick={() =>
          toast.success("Laporan rekap payroll berhasil diekspor ke Excel!")
        }
        className="px-3.5 py-2 bg-[#48C92B] hover:bg-[#1D7F0E] text-[#0A0A0A] hover:text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
      >
        <FileSpreadsheet className="w-3.5 h-3.5" /> Export Rekap Payroll
      </button>
    </div>

    <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#F6F6F6] text-[#525252] uppercase text-[10px] sm:text-[11px] font-bold border-b border-[#E2E2E2]/70 tracking-wider">
            <tr>
              <th className="p-4">Staf</th>
              <th className="p-4">Gaji Pokok</th>
              <th className="p-4">Tunjangan</th>
              <th className="p-4">Bonus Insentif</th>
              <th className="p-4">Total Diterima</th>
              <th className="p-4 text-center">Slip Gaji</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E2E2]">
            {staffs.map((stf) => {
              const bonus = Math.round(stf.totalSalesHandled * 0.015);
              const totalGaji = stf.baseSalary + stf.allowance + bonus;
              return (
                <tr
                  key={stf.id}
                  className="hover:bg-[#F6F6F6]/70 transition-colors"
                >
                  <td className="p-4">
                    <div className="font-bold text-[#0A0A0A]">{stf.name}</div>
                    <div className="text-[11px] text-[#525252]">
                      {stf.role} • {stf.status}
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-[#0A0A0A]">
                    {formatRupiah(stf.baseSalary)}
                  </td>
                  <td className="p-4 text-[#525252]">
                    {formatRupiah(stf.allowance)}
                  </td>
                  <td className="p-4 font-bold text-[#1D7F0E]">
                    +{formatRupiah(bonus)}
                  </td>
                  <td className="p-4 font-black text-[#0066FF] text-sm">
                    {formatRupiah(totalGaji)}
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => onSelectSlip(stf)}
                      className="px-3 py-1.5 bg-[#F6F6F6] hover:bg-[#0066FF] hover:text-white rounded-lg text-xs font-bold text-[#525252] transition-colors cursor-pointer"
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
