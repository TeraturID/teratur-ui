import React from "react";
import { useNavigate } from "react-router-dom";
import { Banknote, CreditCard } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { DashboardKPIs } from "@/shared/types/api";
import { formatRupiah } from "../utils/dashboardHelpers";

interface DashboardFinancialSummaryCardProps {
  kpi: DashboardKPIs | undefined;
}

export const DashboardFinancialSummaryCard: React.FC<
  DashboardFinancialSummaryCardProps
> = ({ kpi }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-sm flex flex-col justify-between gap-4 transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md hover:border-[#E2E2E2]">
      <div>
        <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#525252]">
          Ringkasan Finansial
        </h2>
        <p className="text-base sm:text-lg font-extrabold text-[#0A0A0A] mt-0.5">
          Omset, HPP & Laba Bersih
        </p>
      </div>

      <div className="space-y-3">
        {/* Omset Kotor */}
        <div className="p-3.5 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2] space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-[#0066FF]/10 text-[#0066FF] rounded-lg">
                <CreditCard className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-[#0A0A0A]">
                Omset Kotor
              </span>
            </div>
            <span className="text-xs font-black text-[#0066FF]">
              {kpi ? formatRupiah(kpi.omsetGrossIdr) : "—"}
            </span>
          </div>
          <div className="flex justify-between text-xs pt-1">
            <span className="text-[#525252]">Diskon / Potongan:</span>
            <span className="font-bold text-[#0A0A0A]">
              {kpi
                ? formatRupiah(
                    Math.max(kpi.omsetGrossIdr - kpi.omsetNetIdr, 0),
                  )
                : "—"}
            </span>
          </div>
          <div className="w-full bg-[#E2E2E2] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#0066FF] h-full"
              style={{
                width: `${
                  kpi && kpi.omsetGrossIdr > 0
                    ? Math.min(
                        (kpi.omsetNetIdr / kpi.omsetGrossIdr) * 100,
                        100,
                      )
                    : 100
                }%`,
              }}
            />
          </div>
        </div>

        {/* Omset Net & HPP */}
        <div className="p-3.5 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2] space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-[#48C92B]/10 text-[#1D7F0E] rounded-lg">
                <Banknote className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-[#0A0A0A]">
                Omset Net
              </span>
            </div>
            <span className="text-xs font-black text-[#1D7F0E]">
              {kpi ? formatRupiah(kpi.omsetNetIdr) : "—"}
            </span>
          </div>
          <div className="flex justify-between text-xs pt-1">
            <span className="text-[#525252]">Rasio HPP:</span>
            <span className="font-bold text-[#0A0A0A]">
              {kpi ? `${kpi.cogsRatioPct}%` : "—"}
            </span>
          </div>
          <div className="w-full bg-[#E2E2E2] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#48C92B] h-full"
              style={{
                width: `${kpi ? Math.min(Math.max(kpi.cogsRatioPct, 0), 100) : 0}%`,
              }}
            />
          </div>
        </div>

        {/* Laba Bersih & HPP */}
        <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 text-xs">
          <div className="flex justify-between font-bold text-amber-900 mb-1">
            <span>Nett Profit:</span>
            <span>{kpi ? formatRupiah(kpi.nettProfitIdr) : "—"}</span>
          </div>
          <p className="text-[11px] text-amber-700">
            Margin bersih {kpi ? `${kpi.nettMarginPct}%` : "—"} • Total HPP{" "}
            {kpi ? formatRupiah(kpi.cogsIdr) : "—"}.
          </p>
        </div>
      </div>

      <button
        onClick={() => navigate(ROUTES.DASHBOARD.PENGELUARAN)}
        className="w-full py-2.5 bg-[#F6F6F6] hover:bg-[#E2E2E2] text-[#525252] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-[translate,background-color,scale] duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
      >
        Catat Pengeluaran Operasional &rarr;
      </button>
    </div>
  );
};
