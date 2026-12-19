import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { DashboardKPIs } from "@/shared/types/api";
import type { FinancialChartItem } from "../types";

interface DashboardFinancialChartCardProps {
  kpi: DashboardKPIs | undefined;
  financialChart: FinancialChartItem[];
}

export const DashboardFinancialChartCard: React.FC<
  DashboardFinancialChartCardProps
> = ({ kpi, financialChart }) => {
  const navigate = useNavigate();

  return (
    <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
            Laporan Performa Keuangan
          </h2>
          <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
            Tren Omset, COGS (HPP), dan Laba Bersih
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-[#337DBC]" />
            <span className="text-slate-600">Omset</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-amber-400" />
            <span className="text-slate-600">HPP</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-[#84C163]" />
            <span className="text-slate-600">Nett Profit</span>
          </div>
        </div>
      </div>

      {/* Container Bar Chart */}
      <div className="w-full h-52 sm:h-64 flex items-end justify-between pt-6 px-3 sm:px-6 bg-slate-50/60 rounded-xl border border-slate-100 relative">
        {/* Grid Lines */}
        <div className="absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between pointer-events-none px-4 opacity-40">
          <div className="border-b border-slate-300 w-full" />
          <div className="border-b border-slate-300 w-full" />
          <div className="border-b border-slate-300 w-full" />
        </div>

        {/* Data Bars */}
        {financialChart.length === 0 ? (
          <p className="w-full my-auto text-center text-xs font-semibold text-slate-400">
            Belum ada data transaksi pada periode ini.
          </p>
        ) : (
          financialChart.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center h-full justify-end w-[13%] group z-10"
            >
              <span className="text-[9px] sm:text-[10px] font-black text-slate-700 opacity-90 mb-1.5 group-hover:scale-105 transition-transform">
                {item.revenue}
              </span>

              {/* Triple Bar Container */}
              <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 h-full">
                {/* Revenue Bar */}
                <div
                  className="w-1/3 rounded-t-sm transition-all duration-300 bg-[#337DBC]"
                  style={{ height: `${item.heightRev}%` }}
                  title={`Omset: ${item.revenue}`}
                />
                {/* COGS Bar */}
                <div
                  className="w-1/3 rounded-t-sm transition-all duration-300 bg-amber-400"
                  style={{ height: `${item.heightCogs}%` }}
                  title={`COGS: ${item.cogs}`}
                />
                {/* Profit Bar */}
                <div
                  className="w-1/3 rounded-t-sm transition-all duration-300 bg-[#84C163]"
                  style={{ height: `${item.heightProfit}%` }}
                  title={`Nett Profit: ${item.profit}`}
                />
              </div>

              <span className="text-[10px] sm:text-xs font-bold text-slate-500 mt-2">
                {item.label}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Quick Insight */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 gap-2">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>
            {kpi ? (
              <>
                Rasio HPP saat ini <strong>{kpi.cogsRatioPct}%</strong>{" "}
                {kpi.cogsRatioPct <= 40
                  ? "(sehat, di bawah target 40%)"
                  : kpi.cogsRatioPct <= 55
                    ? "(normal, target ideal ≤40%)"
                    : "(perlu perhatian, target ideal ≤40%)"}
                .
              </>
            ) : (
              "Menghitung efisiensi HPP..."
            )}
          </span>
        </span>
        <button
          onClick={() => navigate(ROUTES.DASHBOARD.LAPORAN_TRANSAKSI)}
          className="text-[#337DBC] font-bold hover:underline self-start sm:self-auto cursor-pointer"
        >
          Lihat Laporan Lengkap &rarr;
        </button>
      </div>
    </div>
  );
};
