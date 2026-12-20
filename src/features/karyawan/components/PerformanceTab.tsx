import React from "react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { Staff } from "@/features/karyawan/types";

interface PerformanceTabProps {
  staffs: Staff[];
}

export const PerformanceTab: React.FC<PerformanceTabProps> = ({ staffs }) => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#E2E2E2] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#525252]">
              Leaderboard Kontribusi Penjualan
            </h3>
            <p className="text-base font-extrabold text-[#0A0A0A] mt-0.5">
              Performa Staf Kasir & Barista Bulan Ini
            </p>
          </div>
          <span className="text-xs font-bold text-[#1D7F0E] bg-[#ECFAE9] px-2 py-1 rounded-lg">
            Real-Time POS
          </span>
        </div>

        <div className="divide-y divide-[#E2E2E2]">
          {staffs
            .slice()
            .sort((a, b) => b.totalSalesHandled - a.totalSalesHandled)
            .map((stf, idx) => (
              <div
                key={stf.id}
                className="p-4 flex items-center justify-between gap-3 hover:bg-[#F6F6F6]/70"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs ${
                      idx === 0
                        ? "bg-amber-500 text-white"
                        : idx === 1
                          ? "bg-[#E2E2E2] text-[#0A0A0A]"
                          : "bg-[#F6F6F6] text-[#525252]"
                    }`}
                  >
                    #{idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-[#0A0A0A]">
                        {stf.name}
                      </h4>
                      <span className="text-[10px] text-[#525252]">
                        ({stf.role})
                      </span>
                    </div>
                    <p className="text-xs text-[#525252]">
                      {stf.totalTrx} Transaksi Dilayani • Rating: ⭐{" "}
                      {stf.ratingScore}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-black text-[#0066FF]">
                    {formatRupiah(stf.totalSalesHandled)}
                  </div>
                  <span className="text-[10px] text-[#525252]">
                    Kontribusi Omset
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#525252]">
            Standar Kualitas & Service
          </h3>
          <p className="text-base font-extrabold text-[#0A0A0A] mt-0.5">
            Evaluasi Tim Teratur
          </p>
        </div>

        <div className="space-y-3">
          <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#525252]">Kecepatan Sajian Pesanan</span>
              <span className="text-[#1D7F0E]">~2.4 Menit / Cup</span>
            </div>
            <div className="w-full bg-[#E2E2E2] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#48C92B] h-full w-[90%]" />
            </div>
          </div>

          <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#525252]">
                Akurasi Resep & Min. Waste
              </span>
              <span className="text-[#0066FF]">99.7% Akurat</span>
            </div>
            <div className="w-full bg-[#E2E2E2] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#0066FF] h-full w-[95%]" />
            </div>
          </div>

          <div className="p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#525252]">Kepuasan Pelanggan (CSAT)</span>
              <span className="text-amber-600">4.8 / 5.0 ⭐</span>
            </div>
            <div className="w-full bg-[#E2E2E2] h-1.5 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full w-[96%]" />
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#EBF3FF] text-xs text-[#0066FF] border border-[#0066FF]/20">
          💡 <strong>Info Insentif:</strong> Staf peringkat 1 & 2 berhak atas
          bonus bulanan sebesar 5% dari target omset.
        </div>
      </div>
    </div>
  </div>
);
