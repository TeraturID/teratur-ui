import React from "react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { ShiftLog } from "@/features/karyawan/types";

export const ActiveShiftSummary: React.FC<{ shift: ShiftLog }> = ({ shift }) => (
  <div className="p-3 bg-[#EBF3FF]/60 rounded-xl border border-[#0066FF]/20 text-xs space-y-1">
    <div className="flex justify-between text-[#525252]">
      <span>Kas Awal Laci:</span>
      <span className="font-bold">{formatRupiah(shift.startingCash)}</span>
    </div>
    <div className="flex justify-between text-[#525252]">
      <span>Penjualan Tunai Shift:</span>
      <span className="font-bold text-[#1D7F0E]">
        + {formatRupiah(shift.cashSales)}
      </span>
    </div>
    <div className="flex justify-between text-[#0A0A0A] font-black pt-1 border-t border-[#0066FF]/20">
      <span>Estimasi Kas Fisik di Laci:</span>
      <span className="text-[#0066FF]">
        {formatRupiah(shift.expectedCash ?? shift.startingCash)}
      </span>
    </div>
  </div>
);
