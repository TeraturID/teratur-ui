import React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import type { DashboardKpiStat } from "../types";

interface DashboardKpiGridProps {
  kpiStats: DashboardKpiStat[];
}

export const DashboardKpiGrid: React.FC<DashboardKpiGridProps> = ({
  kpiStats,
}) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
    {kpiStats.map((kpi) => (
      <div
        key={kpi.id}
        className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/70 shadow-sm flex flex-col justify-between transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {kpi.title}
          </span>
          <div
            className={`w-8 h-8 rounded-xl ${kpi.iconBg} flex items-center justify-center shrink-0`}
          >
            {kpi.icon}
          </div>
        </div>

        <div className="mt-2.5">
          <h3 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight">
            {kpi.value}
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5 font-medium truncate">
            {kpi.subtext}
          </p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-[11px]">
          <span
            className={`inline-flex items-center gap-0.5 font-bold px-1.5 py-0.5 rounded-md ${
              kpi.isPositive
                ? "text-emerald-700 bg-emerald-50"
                : "text-rose-700 bg-rose-50"
            }`}
          >
            {kpi.isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {kpi.trend}
          </span>
          <span className="text-slate-400 font-semibold truncate">
            {kpi.category}
          </span>
        </div>
      </div>
    ))}
  </div>
);
