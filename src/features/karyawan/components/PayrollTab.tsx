import React from "react";
import { FileSpreadsheet, Plus } from "lucide-react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import { formatPayrollPeriod } from "@/features/karyawan/utils/payrollHelpers";
import type { PayrollStub } from "@/shared/types/api";
import type { Staff } from "@/features/karyawan/types";

interface PayrollTabProps {
  payrolls: PayrollStub[];
  staffs: Staff[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onOpenCreate: () => void;
  onExport: () => void;
  onSelectSlip: (staff: Staff, payroll: PayrollStub) => void;
}

export const PayrollTab: React.FC<PayrollTabProps> = ({
  payrolls,
  staffs,
  isLoading,
  isError,
  onRetry,
  onOpenCreate,
  onExport,
  onSelectSlip,
}) => (
  <div className="space-y-4">
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col sm:flex-row justify-between sm:items-center gap-3">
      <div>
        <h3 className="text-base font-bold text-[#0A0A0A]">
          Rekap Payroll Staf
        </h3>
        <p className="text-xs text-[#525252]">
          Catat gaji pokok, bonus, dan potongan staf per periode. Estimasi di
          atas dihitung dari total gaji pokok + tunjangan data staf.
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onExport}
          className="px-3.5 py-2 bg-[#F6F6F6] hover:bg-[#E2E2E2] text-[#525252] rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" /> Export CSV
        </button>
        <button
          onClick={onOpenCreate}
          className="px-3.5 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Catat Payroll
        </button>
      </div>
    </div>

    <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
      {isError ? (
        <div className="p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-rose-700">
            Gagal memuat data payroll.
          </p>
          <button
            onClick={onRetry}
            className="px-3 py-1.5 rounded-lg bg-[#0066FF] text-white text-xs font-bold cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#F6F6F6] text-[#525252] uppercase text-[10px] sm:text-[11px] font-bold border-b border-[#E2E2E2]/70 tracking-wider">
              <tr>
                <th className="p-4">Staf</th>
                <th className="p-4">Periode</th>
                <th className="p-4">Gaji Pokok</th>
                <th className="p-4">Bonus</th>
                <th className="p-4">Potongan</th>
                <th className="p-4">Total Diterima</th>
                <th className="p-4 text-center">Slip Gaji</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E2E2]">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-[#525252]">
                    Memuat data payroll...
                  </td>
                </tr>
              ) : payrolls.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-[#525252]">
                    Belum ada data payroll tercatat. Klik "Catat Payroll" untuk
                    menambah data.
                  </td>
                </tr>
              ) : (
                payrolls.map((payroll) => {
                  const staff =
                    staffs.find((s) => s.id === payroll.staffId) ||
                    staffs.find((s) => s.name === payroll.staffName) ||
                    null;
                  return (
                    <tr
                      key={payroll.id}
                      className="hover:bg-[#F6F6F6]/70 transition-colors"
                    >
                      <td className="p-4">
                        <div className="font-bold text-[#0A0A0A]">
                          {payroll.staffName || "-"}
                        </div>
                        <div className="text-[11px] text-[#525252]">
                          {payroll.staffRole || staff?.role || "-"}
                        </div>
                      </td>
                      <td className="p-4 text-[#525252] font-medium">
                        {formatPayrollPeriod(
                          payroll.periodStart,
                          payroll.periodEnd,
                        )}
                      </td>
                      <td className="p-4 font-semibold text-[#0A0A0A]">
                        {formatRupiah(payroll.baseSalaryIdr)}
                      </td>
                      <td className="p-4 font-bold text-[#1D7F0E]">
                        +{formatRupiah(payroll.bonusIdr)}
                      </td>
                      <td className="p-4 text-[#525252]">
                        -{formatRupiah(payroll.deductionsIdr)}
                      </td>
                      <td className="p-4 font-black text-[#0066FF] text-sm">
                        {formatRupiah(payroll.totalNetIdr)}
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => staff && onSelectSlip(staff, payroll)}
                          disabled={!staff}
                          title={
                            staff
                              ? "Lihat slip gaji"
                              : "Data staf sudah tidak tersedia"
                          }
                          className="px-3 py-1.5 bg-[#F6F6F6] hover:bg-[#0066FF] hover:text-white rounded-lg text-xs font-bold text-[#525252] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Cetak Slip
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
);
