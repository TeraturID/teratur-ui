import React from "react";
import { Flame } from "lucide-react";
import type { DashboardMenuPerformanceItem } from "@/shared/types/api";
import type { DashboardMenuFilter } from "../types";
import { formatRupiah } from "../utils/dashboardHelpers";

interface DashboardMenuPerformanceCardProps {
  menuPerformance: DashboardMenuPerformanceItem[];
  selectedMenuFilter: DashboardMenuFilter;
  onFilterChange: (filter: DashboardMenuFilter) => void;
}

export const DashboardMenuPerformanceCard: React.FC<
  DashboardMenuPerformanceCardProps
> = ({ menuPerformance, selectedMenuFilter, onFilterChange }) => (
  <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-sm overflow-hidden">
    <div className="p-4 sm:p-5 border-b border-[#E2E2E2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#525252]">
          Performa Menu & Analisis HPP
        </h2>
        <p className="text-base font-extrabold text-[#0A0A0A] mt-0.5">
          Daftar Menu Terlaris & Profitabilitas
        </p>
      </div>

      {/* Filter Switcher */}
      <div className="flex items-center gap-1 bg-[#F6F6F6] p-1 rounded-xl text-xs font-bold">
        <button
          onClick={() => onFilterChange("terlaris")}
          className={`px-3 py-1.5 rounded-lg transition-[color,background-color,box-shadow,scale] duration-200 cursor-pointer active:scale-95 ${
            selectedMenuFilter === "terlaris"
              ? "bg-white text-[#0066FF] shadow-sm"
              : "text-[#525252]"
          }`}
        >
          Paling Laris
        </button>
        <button
          onClick={() => onFilterChange("margin_tinggi")}
          className={`px-3 py-1.5 rounded-lg transition-[color,background-color,box-shadow,scale] duration-200 cursor-pointer active:scale-95 ${
            selectedMenuFilter === "margin_tinggi"
              ? "bg-white text-[#0066FF] shadow-sm"
              : "text-[#525252]"
          }`}
        >
          Margin Tertinggi (%)
        </button>
      </div>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-[#F6F6F6] text-[#525252] uppercase text-[10px] sm:text-[11px] font-bold border-b border-[#E2E2E2]/70 tracking-wider">
          <tr>
            <th className="p-4">Menu & Kategori</th>
            <th className="p-4">Terjual</th>
            <th className="p-4">Harga Jual</th>
            <th className="p-4">HPP Bahan</th>
            <th className="p-4">Gross Margin</th>
            <th className="p-4 text-right">Laba Kotor</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E2E2]">
          {menuPerformance.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="p-8 text-center text-xs font-semibold text-[#525252]"
              >
                Belum ada data penjualan menu pada periode ini.
              </td>
            </tr>
          )}
          {menuPerformance.map((menu, idx) => (
            <tr key={idx} className="hover:bg-[#F6F6F6]/70 transition-colors duration-200">
              <td className="p-4">
                <div className="font-bold text-[#0A0A0A] flex items-center gap-1.5">
                  {menu.soldCount >= 300 && (
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                  )}
                  {menu.name}
                </div>
                <div className="text-[11px] text-[#525252] mt-0.5">
                  Menu
                </div>
              </td>
              <td className="p-4 font-black text-[#0A0A0A]">
                {menu.soldCount}{" "}
                <span className="text-[10px] font-normal text-[#525252]">
                  Porsi
                </span>
              </td>
              <td className="p-4 text-[#525252] font-medium">
                {formatRupiah(menu.sellingPriceIdr)}
              </td>
              <td className="p-4 text-amber-600 font-semibold">
                {formatRupiah(menu.cogsIdr)}
              </td>
              <td className="p-4">
                <span className="inline-flex items-center font-bold px-2 py-0.5 rounded bg-[#ECFAE9] text-[#1D7F0E] text-xs">
                  {menu.marginPct != null ? `${menu.marginPct}%` : "—"}
                </span>
              </td>
              <td className="p-4 text-right font-black text-[#0066FF]">
                {formatRupiah(menu.grossProfitIdr)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
