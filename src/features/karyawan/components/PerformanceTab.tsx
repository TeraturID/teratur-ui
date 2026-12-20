import React from "react";
import { Award, Info } from "lucide-react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { Staff } from "@/features/karyawan/types";

interface PerformanceTabProps {
  staffs: Staff[];
}

export const PerformanceTab: React.FC<PerformanceTabProps> = ({ staffs }) => {
  const sorted = staffs
    .slice()
    .sort((a, b) => b.totalSalesHandled - a.totalSalesHandled);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-[#E2E2E2] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#525252]">
                Leaderboard Kontribusi Penjualan
              </h3>
              <p className="text-base font-extrabold text-[#0A0A0A] mt-0.5">
                Performa Staf dari Transaksi POS
              </p>
            </div>
            <span className="text-xs font-bold text-[#1D7F0E] bg-[#ECFAE9] px-2 py-1 rounded-lg">
              Data Penjualan
            </span>
          </div>

          {sorted.length === 0 ? (
            <div className="p-6 text-center text-sm text-[#525252]">
              Belum ada data staf untuk ditampilkan.
            </div>
          ) : (
            <div className="divide-y divide-[#E2E2E2]">
              {sorted.map((stf, idx) => (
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
                        {stf.totalTrx} Transaksi Dilayani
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
          )}
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#EBF3FF] text-[#0066FF]">
              <Award className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#525252]">
                KPI & Penilaian Tim
              </h3>
              <p className="text-sm font-extrabold text-[#0A0A0A]">
                Belum Tersedia
              </p>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2] text-xs text-[#525252] space-y-1.5">
            <p className="flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0066FF]" />
              Endpoint performa & KPI detail (kecepatan sajian, CSAT, akurasi
              resep) belum tersedia di server (Phase 2).
            </p>
            <p>
              Leaderboard di samping dihitung dari data transaksi POS yang
              tercatat per staf.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
